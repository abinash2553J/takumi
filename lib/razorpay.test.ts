import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { parseOrderAmountPaise, verifyRazorpaySignature } from "./razorpay";

test("validates minimum 100 paise integer amounts", () => {
  assert.equal(parseOrderAmountPaise(99), null);
  assert.equal(parseOrderAmountPaise(100.5), null);
  assert.equal(parseOrderAmountPaise("abc"), null);
  assert.equal(parseOrderAmountPaise(100), 100);
  assert.equal(parseOrderAmountPaise(49900), 49900);
});

test("verifies authentic HMAC-SHA256 signature and rejects tampering", () => {
  const secret = "test_secret_key";
  const orderId = "order_Q12345";
  const paymentId = "pay_Q67890";
  const sig = createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  assert.equal(verifyRazorpaySignature(orderId, paymentId, sig, secret), true);
  assert.equal(verifyRazorpaySignature(orderId, "pay_TAMPERED", sig, secret), false);
  assert.equal(verifyRazorpaySignature(orderId, paymentId, "bad_sig", secret), false);
});
