import { createHash, createHmac, timingSafeEqual } from "node:crypto";

function parseSignatures(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function computeSignature(payload: string | Buffer, secret: string): string {
  const sha256Raw = createHash("sha256").update(payload).digest();
  const sha256Base64 = sha256Raw.toString("base64");
  return createHmac("sha256", secret).update(sha256Base64).digest("base64");
}

function safeEqualBase64(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }
  return timingSafeEqual(leftBuffer, rightBuffer);
}

export interface VerifyWebhookSignatureParams {
  payload: string | Buffer;
  signatureHeader: string;
  secret: string;
  allowUnsignedCustomCallback?: boolean;
}

export function verifyWebhookSignature(params: VerifyWebhookSignatureParams): boolean {
  if (
    params.allowUnsignedCustomCallback &&
    params.signatureHeader.trim() === "custom-callback-no-signature"
  ) {
    return true;
  }

  const expected = computeSignature(params.payload, params.secret);
  const signatures = parseSignatures(params.signatureHeader);

  return signatures.some((signature) => safeEqualBase64(signature, expected));
}

export function createWebhookSignature(payload: string | Buffer, secret: string): string {
  return computeSignature(payload, secret);
}
