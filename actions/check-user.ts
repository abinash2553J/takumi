"use server";

import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

// Looks up the local User row by clerkId, creating it on first sight.
// Plans and subscriptions live in Clerk, not here.
export async function checkUser() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const existing = await prisma.user.findUnique({
    where: { clerkId: clerkUser.id },
  });

  if (existing) return existing;

  const primaryEmail =
    clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId) ??
    clerkUser.emailAddresses[0];
  const email = primaryEmail?.emailAddress;
  if (!email) return null;

  const profile = {
    clerkId: clerkUser.id,
    name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || null,
    imageUrl: clerkUser.imageUrl,
  };

  if (primaryEmail.verification?.status === "verified") {
    return prisma.user.upsert({
      where: { email },
      update: profile,
      create: { email, ...profile },
    });
  }

  return prisma.user.create({
    data: { email, ...profile },
  });
}
