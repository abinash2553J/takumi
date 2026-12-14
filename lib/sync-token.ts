import { createHmac } from "node:crypto";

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
