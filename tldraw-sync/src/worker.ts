import { verifyCanvasTicket } from "./sync-auth";

// Routes each canvas to its own room: /connect/<roomId> opens a WebSocket to that room's
// Durable Object, so everyone on the same canvas talks to the same instance.
export { TldrawRoom } from "./TldrawRoom";

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/connect\/([\w-]+)$/);
    if (!match) return new Response("Not found", { status: 404 });

    const roomId = match[1];
    const token = url.searchParams.get("token");
    const ticket =
      token && env.TLDRAW_SYNC_SECRET
        ? await verifyCanvasTicket(token, env.TLDRAW_SYNC_SECRET)
        : null;
    if (!ticket || ticket.roomId !== roomId) {
      return new Response("Unauthorized", { status: 401 });
    }

    const room = env.TLDRAW_ROOM.get(env.TLDRAW_ROOM.idFromName(roomId));
    return room.fetch(request);
  },
};
