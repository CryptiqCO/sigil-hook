import { createHmac, timingSafeEqual } from "node:crypto";

/** Compute SHA-256 HMAC as lowercase hex for vendors that ship raw digests. */
export function hexHmacSha256(secret: string, body: Buffer): string {
  return createHmac("sha256", secret).update(body).digest("hex");
}

export function timingSafeHexEqual(left: string, right: string): boolean {
  const a = Buffer.from(left, "utf8");
  const b = Buffer.from(right, "utf8");
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export function verifyHexWebhook(secret: string, rawBody: Buffer, signatureHex: string): boolean {
  const expected = hexHmacSha256(secret, rawBody);
  return timingSafeHexEqual(expected, signatureHex);
}

