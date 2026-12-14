import { clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { entitlementsFromFeatures } from "@/lib/plan-limits";

// Everything is scoped to an "owner": a Clerk org id for org workspaces, or a Clerk user id for
// personal ones. Clerk prefixes its ids, so they can't collide.
export const workspaceOwnerSelect = { clerkOrgId: true, creator: { select: { clerkId: true } } } as const;

export function workspaceOwnerId(workspace: { clerkOrgId: string | null; creator: { clerkId: string } }) {
  return workspace.clerkOrgId ?? workspace.creator.clerkId;
}

export async function getWorkspaceOwnerId(workspaceId: string) {
  const workspace = await prisma.workspace.findUniqueOrThrow({ where: { id: workspaceId }, select: workspaceOwnerSelect });
  return workspaceOwnerId(workspace);
}

// The owner's plan features, looked up from Clerk on the server. This works for any owner, not
// just the org selected in the viewer's switcher, and even for signed-out viewers (shared links).
export async function getEntitlements(ownerId: string) {
  const clerk = await clerkClient();
  const isOrg = ownerId.startsWith("org_");
  const features = new Set<string>();

  try {
    const subscription = isOrg
      ? await clerk.billing.getOrganizationBillingSubscription(ownerId)
      : await clerk.billing.getUserBillingSubscription(ownerId);
    for (const item of subscription.subscriptionItems) {
      // past_due keeps access while Clerk retries the payment.
      if (item.status === "active" || item.status === "past_due") {
        item.plan?.features.forEach((feature) => features.add(feature.slug));
      }
    }
  } catch {
    // No subscription (or Clerk unreachable): treat as the free plan.
  }

  const { promptLimitPerMember, ...entitlements } = entitlementsFromFeatures(features);
  let promptLimit: number = promptLimitPerMember;
  if (entitlements.isPaid) {
    const members = isOrg
      ? ((await clerk.organizations.getOrganization({ organizationId: ownerId, includeMembersCount: true }))
          .membersCount ?? 1)
      : 1;
    promptLimit *= members;
  }

  return { ...entitlements, promptLimit };
}

function startOfMonthUtc() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
}

// This month's prompts against the owner's allowance.
export async function getPromptUsage(ownerId: string) {
  const [{ promptLimit, isPaid }, used] = await Promise.all([
    getEntitlements(ownerId),
    prisma.agentPrompt.count({ where: { ownerId, createdAt: { gte: startOfMonthUtc() } } }),
  ]);
  return { used, limit: promptLimit, isPaid };
}

export async function reservePrompt(
  ownerId: string,
  userId: string,
  workspaceId: string
): Promise<{ reserved: true; id: string } | { reserved: false; used: number; limit: number }> {
  const { promptLimit } = await getEntitlements(ownerId);

  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${ownerId}))`;
    const used = await tx.agentPrompt.count({ where: { ownerId, createdAt: { gte: startOfMonthUtc() } } });
    if (used >= promptLimit) return { reserved: false, used, limit: promptLimit };

    const { id } = await tx.agentPrompt.create({
      data: { ownerId, userId, workspaceId },
      select: { id: true },
    });
    return { reserved: true, id };
  });
}

export async function releasePrompt(id: string) {
  await prisma.agentPrompt.deleteMany({ where: { id } });
}
