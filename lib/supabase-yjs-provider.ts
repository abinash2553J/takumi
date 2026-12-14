import * as Y from "yjs";
import {
  Awareness,
  applyAwarenessUpdate,
  encodeAwarenessUpdate,
  removeAwarenessStates,
} from "y-protocols/awareness";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { fromBase64, toBase64 } from "@/lib/base64";

const PEER_SYNC_WAIT_MS = 500;
const TOKEN_REFRESH_BUFFER_MS = 30_000;
const TOKEN_REFRESH_MIN_MS = 5_000;

// Syncs a Yjs document between everyone viewing the same doc, over a private Supabase Realtime
// channel authorized with a server-issued workspace token.
export class SupabaseYjsProvider {
  readonly awareness: Awareness;
  private channel?: RealtimeChannel;
  private subscribed = false;
  private isReady = false;
  private destroyed = false;
  private readyTimeout?: ReturnType<typeof setTimeout>;
  private refreshTimeout?: ReturnType<typeof setTimeout>;
  private abortController = new AbortController();

  // onReady fires once, shortly after joining (giving peers a moment to send unsaved edits),
  // or right away if Realtime can't connect, so the editor still opens with the saved state.
  constructor(
    private doc: Y.Doc,
    private roomId: string,
    private onReady: () => void
  ) {
    this.awareness = new Awareness(doc);
    this.doc.on("update", this.handleDocUpdate);
    this.awareness.on("update", this.handleAwarenessUpdate);
    void this.connect();
  }

  private async fetchRealtimeToken(): Promise<{ realtimeToken: string; expiresAt?: number } | null> {
    const res = await fetch(`/api/workspaces/${encodeURIComponent(this.roomId)}/sync-token`, {
      signal: this.abortController.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { realtimeToken?: string; expiresAt?: number };
    if (!data.realtimeToken) return null;
    return { realtimeToken: data.realtimeToken, expiresAt: data.expiresAt };
  }

  private async connect() {
    try {
      const tokenData = await this.fetchRealtimeToken();
      if (this.destroyed) return;
      if (!tokenData) {
        this.markReady();
        return;
      }

      await supabase.realtime.setAuth(tokenData.realtimeToken);
      if (this.destroyed) return;
      if (tokenData.expiresAt) this.scheduleRefresh(tokenData.expiresAt);

      this.channel = supabase.channel(`doc:${this.roomId}`, {
        config: {
          private: true,
          broadcast: { self: false },
        },
      });

      this.channel
        .on("broadcast", { event: "update" }, ({ payload }) => {
          Y.applyUpdate(this.doc, fromBase64(payload.update), this);
        })
        .on("broadcast", { event: "awareness" }, ({ payload }) => {
          applyAwarenessUpdate(this.awareness, fromBase64(payload.update), this);
        })
        .on("broadcast", { event: "sync-request" }, () => {
          this.sendFullState();
        })
        .subscribe((status) => {
          if (status !== "SUBSCRIBED") {
            this.subscribed = false;
            this.markReady();
            return;
          }
          this.subscribed = true;
          // Share anything we already have, then ask peers for what we're missing.
          this.sendFullState();
          this.send("sync-request", {});
          this.readyTimeout ??= setTimeout(this.markReady, PEER_SYNC_WAIT_MS);
        });
    } catch {
      if (!this.destroyed) this.markReady();
    }
  }

  private scheduleRefresh(expiresAt: number) {
    clearTimeout(this.refreshTimeout);
    const delayMs = Math.max(expiresAt * 1000 - Date.now() - TOKEN_REFRESH_BUFFER_MS, TOKEN_REFRESH_MIN_MS);
    this.refreshTimeout = setTimeout(() => void this.refreshAuth(), delayMs);
  }

  private async refreshAuth() {
    if (this.destroyed) return;
    try {
      const tokenData = await this.fetchRealtimeToken();
      if (this.destroyed || !tokenData) return;
      await supabase.realtime.setAuth(tokenData.realtimeToken);
      if (!this.destroyed && tokenData.expiresAt) this.scheduleRefresh(tokenData.expiresAt);
    } catch {
      if (!this.destroyed) {
        this.refreshTimeout = setTimeout(() => void this.refreshAuth(), TOKEN_REFRESH_MIN_MS);
      }
    }
  }

  // Remote updates are applied with `this` as the origin, so they aren't echoed back out.
  private handleDocUpdate = (update: Uint8Array, origin: unknown) => {
    if (origin !== this) this.send("update", { update: toBase64(update) });
  };

  private handleAwarenessUpdate = (
    { added, updated, removed }: { added: number[]; updated: number[]; removed: number[] },
    origin: unknown
  ) => {
    if (origin === this) return;
    const changed = [...added, ...updated, ...removed];
    this.send("awareness", { update: toBase64(encodeAwarenessUpdate(this.awareness, changed)) });
  };

  private markReady = () => {
    clearTimeout(this.readyTimeout);
    if (this.isReady) return;
    this.isReady = true;
    this.onReady();
  };

  private sendFullState() {
    this.send("update", { update: toBase64(Y.encodeStateAsUpdate(this.doc)) });
    this.send("awareness", {
      update: toBase64(encodeAwarenessUpdate(this.awareness, [this.doc.clientID])),
    });
  }

  private send(event: string, payload: Record<string, unknown>) {
    if (!this.subscribed || !this.channel) return;
    this.channel.send({ type: "broadcast", event, payload });
  }

  destroy() {
    this.destroyed = true;
    this.abortController.abort();
    clearTimeout(this.readyTimeout);
    clearTimeout(this.refreshTimeout);
    this.isReady = true;
    // Tell peers our cursor is gone before leaving.
    removeAwarenessStates(this.awareness, [this.doc.clientID], "destroy");
    this.doc.off("update", this.handleDocUpdate);
    this.awareness.off("update", this.handleAwarenessUpdate);
    this.awareness.destroy();
    if (this.channel) supabase.removeChannel(this.channel);
  }
}
