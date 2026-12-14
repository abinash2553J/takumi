import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { workspaceOwnerSelect } from "@/lib/billing";

const EDITABLE_ORG_ROLES = new Set(["org:admin", "org:member"]);

export function canEditOrgRole(role: string | null | undefined) {
  return Boolean(role && EDITABLE_ORG_ROLES.has(role));
}

async function hasWorkspaceAccess(workspaceId: string, requireWrite: boolean) {
  const { userId, orgId, orgRole } = await auth();
  if (!userId) return false;

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: workspaceOwnerSelect,
  });
  if (!workspace) return false;

  if (!workspace.clerkOrgId) return workspace.creator.clerkId === userId;
  if (workspace.clerkOrgId === orgId) return !requireWrite || canEditOrgRole(orgRole);

  // The session only knows the active org, so check full membership for links into another org.
  const clerk = await clerkClient();
  const limit = 100;
  for (let offset = 0; ; offset += limit) {
    const { data: memberships, totalCount } = await clerk.users.getOrganizationMembershipList({
      userId,
      limit,
      offset,
    });
    const membership = memberships.find((m) => m.organization.id === workspace.clerkOrgId);
    if (membership) return !requireWrite || canEditOrgRole(membership.role);
    if (memberships.length < limit || offset + memberships.length >= totalCount) return false;
  }
}

// Org workspaces are readable by every member of that org; personal (org-less) ones only by their creator.
export function canAccessWorkspace(workspaceId: string) {
  return hasWorkspaceAccess(workspaceId, false);
}

// Write access excludes read-only org:viewer members.
export function canEditWorkspace(workspaceId: string) {
  return hasWorkspaceAccess(workspaceId, true);
}
