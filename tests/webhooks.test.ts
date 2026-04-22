import { createWebhookSignature, verifyWebhookSignature } from "../src/webhooks/signature";

describe("webhook signatures", () => {
  it("verifies valid signatures", () => {
    const payload = JSON.stringify({ id: "evt_1", eventType: "PaymentSucceeded" });
    const secret = "test-secret";
    const signature = createWebhookSignature(payload, secret);

    expect(
      verifyWebhookSignature({
        payload,
        signatureHeader: signature,
        secret
      })
    ).toBe(true);
  });

  it("rejects invalid signatures", () => {
    const payload = JSON.stringify({ id: "evt_1" });
    expect(
      verifyWebhookSignature({
        payload,
        signatureHeader: "not-valid",
        secret: "test-secret"
      })
    ).toBe(false);
  });
});
