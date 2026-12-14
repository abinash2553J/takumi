type CanvasTicket = {
  exp: number;
  iat: number;
  roomId: string;
  sub: string;
  workspaceId: string;
};

function decodeBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function isCanvasTicket(value: unknown): value is CanvasTicket {
  if (!value || typeof value !== "object") return false;
  const ticket = value as Record<string, unknown>;
  const now = Math.floor(Date.now() / 1000);
  return (
    typeof ticket.exp === "number" &&
    Number.isSafeInteger(ticket.exp) &&
    ticket.exp > now &&
    ticket.exp <= now + 5 * 60 &&
    typeof ticket.iat === "number" &&
    Number.isSafeInteger(ticket.iat) &&
    ticket.iat >= now - 5 * 60 &&
    ticket.iat <= now + 30 &&
    ticket.exp - ticket.iat <= 5 * 60 &&
    typeof ticket.roomId === "string" &&
    typeof ticket.workspaceId === "string" &&
    ticket.roomId === `outpost-${ticket.workspaceId}` &&
    typeof ticket.sub === "string" &&
    ticket.sub.length <= 256
  );
}

export async function verifyCanvasTicket(token: string, secret: string): Promise<CanvasTicket | null> {
  if (token.length > 2048 || new TextEncoder().encode(secret).length < 32) return null;
  const [encodedHeader, encodedPayload, encodedSignature, extra] = token.split(".");
  if (!encodedHeader || !encodedPayload || !encodedSignature || extra !== undefined) return null;

  try {
    const header = JSON.parse(new TextDecoder().decode(decodeBase64Url(encodedHeader)));
    if (header.alg !== "HS256" || header.typ !== "JWT") return null;

    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(encodedSignature),
      new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`)
    );
    if (!valid) return null;

    const claims: unknown = JSON.parse(new TextDecoder().decode(decodeBase64Url(encodedPayload)));
    return isCanvasTicket(claims) ? claims : null;
  } catch {
    return null;
  }
}
