import { generateKeyPairSync } from "node:crypto";

import { encryptCardData } from "../src/s2s/encryption";

describe("S2S encryption", () => {
  it("encrypts sensitive fields to base64 payloads", () => {
    const { publicKey } = generateKeyPairSync("rsa", {
      modulusLength: 2048,
      publicKeyEncoding: { type: "pkcs1", format: "pem" },
      privateKeyEncoding: { type: "pkcs1", format: "pem" }
    });

    const encrypted = encryptCardData(
      {
        cardHolder: "John Doe",
        cardNumber: "5345430018820011",
        expirationMonth: "12",
        expirationYear: "2029",
        securityCode: "123"
      },
      publicKey
    );

    expect(encrypted.cardHolder).toBe("John Doe");
    expect(encrypted.expirationMonth).toBe("12");
    expect(encrypted.expirationYear).toBe("2029");

    expect(encrypted.cardNumber).not.toBe("5345430018820011");
    expect(encrypted.securityCode).not.toBe("123");

    const decodedPan = Buffer.from(encrypted.cardNumber, "base64");
    const decodedCvv = Buffer.from(encrypted.securityCode ?? "", "base64");

    expect(decodedPan.byteLength).toBeGreaterThan(0);
    expect(decodedCvv.byteLength).toBeGreaterThan(0);
  });
});
