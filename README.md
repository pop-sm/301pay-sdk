# 301pay-sdk

Unofficial Node.js SDK for Klirway 301Pay APIs.

## Install

```bash
npm install 301pay-sdk
```

## Quick start

```ts
import { Client301Pay } from "301pay-sdk";

const client = new Client301Pay({
  submerchantId: process.env.SUBMERCHANT_ID!,
  submerchantApiKey: process.env.SUBMERCHANT_API_KEY!,
  liveMode: false
});

const payment = await client.payments.create({
  reference: "Order-123",
  amount: 10.5,
  currency: "EUR",
  returnUrls: {
    returnUrl: "https://example.com/ok",
    cancelUrl: "https://example.com/cancel",
    failedUrl: "https://example.com/failed"
  }
});
```

## Supported resources

- account
- charges (S2S)
- customers
- disputes
- payments
- payouts
- refunds
- subscribers
- subscriptions
- transactions

## Webhook signature verification

```ts
import { verifyWebhookSignature } from "301pay-sdk";

const valid = verifyWebhookSignature({
  payload: rawBody,
  signatureHeader: req.headers["x-event-signatures"] as string,
  secret: process.env.WEBHOOK_SECRET!,
  allowUnsignedCustomCallback: true
});
```

## S2S card encryption helper

```ts
import { encryptCardData } from "301pay-sdk";

const encrypted = encryptCardData(
  {
    cardHolder: "Mario Rossi",
    cardNumber: "5345430018820011",
    expirationMonth: "12",
    expirationYear: "2029",
    securityCode: "123",
    savePaymentMethod: true
  },
  encryptionKeyPem
);
```

## Error handling

```ts
import { ApiError } from "301pay-sdk";

try {
  await client.payments.get("pay_123");
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.status, error.problemDetails);
  }
}
```

## Development

```bash
npm ci
npm run lint
npm run typecheck
npm run test:run
npm run build
```
