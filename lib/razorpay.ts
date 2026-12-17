import { createHmac, timingSafeEqual } from "node:crypto";

export const MIN_ORDER_PAISE = 100;
const MAX_ORDER_PAISE = 5_000_000; // ₹50,000 safety ceiling

export function parseOrderAmountPaise(value: unknown): number | null {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(num) || num < MIN_ORDER_PAISE || num > MAX_ORDER_PAISE) {
    return null;
  }
  return num;
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  keySecret: string
): boolean {
  if (!orderId || !paymentId || !signature || !keySecret) return false;

  const expected = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(signature, "utf8");

  return (
    expectedBuf.length === actualBuf.length && timingSafeEqual(expectedBuf, actualBuf)
  );
}
