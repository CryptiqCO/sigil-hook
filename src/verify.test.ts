import { describe, expect, test } from "vitest";

import { hexHmacSha256, timingSafeHexEqual, verifyHexWebhook } from "./verify.js";

describe("sigil-hook", () => {
  test("webhook verification accepts matching signatures", () => {
    const secret = "shared-secret";
    const body = Buffer.from(JSON.stringify({ ok: true }), "utf8");
    const sig = hexHmacSha256(secret, body);
    expect(verifyHexWebhook(secret, body, sig)).toBe(true);
  });

  test("timingSafeHexEqual rejects length mismatch fast", () => {
    expect(timingSafeHexEqual("abcd", "abcde")).toBe(false);
  });

  test("tampered bodies fail verification", () => {
    const secret = "another-secret";
    const original = Buffer.from("payload", "utf8");
    const sig = hexHmacSha256(secret, original);
    const tampered = Buffer.from("paylaod", "utf8");
    expect(verifyHexWebhook(secret, tampered, sig)).toBe(false);
  });
});

test("helper rejects subtly different hex lengths", () => {
  expect(timingSafeHexEqual("aa", "aaa")).toBe(false);
});
