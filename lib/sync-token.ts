import { createHmac, timingSafeEqual } from "node:crypto";

export function signSyncToken(secret: string, claims: Record<string, string | number>) {
  if (Buffer.byteLength(secret) < 32) {
    throw new Error("Sync signing secrets must contain at least 32 bytes");
  }

  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url");
  const unsignedToken = `${header}.${payload}`;
  const signature = createHmac("sha256", secret).update(unsignedToken).digest("base64url");

  return `${unsignedToken}.${signature}`;
}

export function verifySyncToken(secret: string, token: string): Record<string, unknown> | null {
  if (Buffer.byteLength(secret) < 32 || token.length > 2048) return null;
  const [headerB64, payloadB64, sigB64, extra] = token.split(".");
  if (!headerB64 || !payloadB64 || !sigB64 || extra !== undefined) return null;

  try {
    const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8")) as Record<string, unknown>;
    if (header.alg !== "HS256" || header.typ !== "JWT") return null;

    const expected = createHmac("sha256", secret).update(`${headerB64}.${payloadB64}`).digest();
    const actual = Buffer.from(sigB64, "base64url");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;

    const payload: unknown = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    return payload && typeof payload === "object" ? (payload as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
