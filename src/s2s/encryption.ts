import { constants, publicEncrypt } from "node:crypto";

import type { S2SCard } from "../types";

export interface EncryptedS2SCard {
  cardHolder: string;
  cardNumber: string;
  expirationMonth: string;
  expirationYear: string;
  securityCode?: string;
  savePaymentMethod?: boolean;
}

function encryptValue(value: string, publicKeyPem: string): string {
  const encrypted = publicEncrypt(
    {
      key: publicKeyPem,
      padding: constants.RSA_PKCS1_PADDING
    },
    Buffer.from(value, "utf8")
  );

  return encrypted.toString("base64");
}

export function encryptCardData(card: S2SCard, publicKeyPem: string): EncryptedS2SCard {
  const result: EncryptedS2SCard = {
    cardHolder: card.cardHolder,
    cardNumber: encryptValue(card.cardNumber, publicKeyPem),
    expirationMonth: card.expirationMonth,
    expirationYear: card.expirationYear,
    savePaymentMethod: card.savePaymentMethod
  };

  if (card.securityCode) {
    result.securityCode = encryptValue(card.securityCode, publicKeyPem);
  }

  return result;
}
