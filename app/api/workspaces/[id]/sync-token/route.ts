import { auth } from "@clerk/nextjs/server";
import { canAccessWorkspace } from "@/lib/workspace-access";
import { signSyncToken } from "@/lib/sync-token";

const TOKEN_LIFETIME_SECONDS = 5 * 60;
const NO_STORE = { "Cache-Control": "private, no-store, max-age=0" };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });

  const { id: workspaceId } = await params;
  if (!(await canAccessWorkspace(workspaceId))) {
    return Response.json({ error: "Workspace not found" }, { status: 404, headers: NO_STORE });
  }

  const supabaseJwtSecret = process.env.SUPABASE_JWT_SECRET;
  const tldrawSyncSecret = process.env.TLDRAW_SYNC_SECRET;
  if (
    !supabaseJwtSecret ||
    !tldrawSyncSecret ||
    Buffer.byteLength(supabaseJwtSecret) < 32 ||
    Buffer.byteLength(tldrawSyncSecret) < 32
  ) {
    return Response.json({ error: "Collaboration is not configured" }, { status: 503, headers: NO_STORE });
  }

  const issuedAt = Math.floor(Date.now() / 1000);
  const expiresAt = issuedAt + TOKEN_LIFETIME_SECONDS;

  const realtimeToken = signSyncToken(supabaseJwtSecret, {
    aud: "authenticated",
    exp: expiresAt,
    iat: issuedAt,
    role: "takumi_realtime",
    sub: userId,
    workspace_id: workspaceId,
  });
  const canvasToken = signSyncToken(tldrawSyncSecret, {
    exp: expiresAt,
    iat: issuedAt,
    roomId: `outpost-${workspaceId}`,
    sub: userId,
    workspaceId,
  });

  return Response.json(
    { canvasToken, expiresAt, realtimeToken },
    { headers: NO_STORE }
  );
}
