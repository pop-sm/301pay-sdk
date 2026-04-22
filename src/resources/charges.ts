import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreateS2SChargeRequest {
  paymentId?: string;
  configurationId?: string;
}

export interface CreateS2SChargeResponse {
  id?: string;
  encryptionKey?: string;
}

export interface AuthorizeS2SChargeRequest {
  storeReference?: string;
  gdiNotifyUrl: string;
  authNotifyUrl: string;
  card?: {
    cardHolder: string;
    cardNumber: string;
    expirationMonth: string;
    expirationYear: string;
    securityCode?: string;
    savePaymentMethod?: boolean;
  };
  paymentMethod?: {
    paymentMethodId?: string;
    use3DS?: boolean;
  };
}

export interface AuthorizeS2SChargeResponse {
  completed: boolean;
  success: boolean;
  gatewayCode?: string;
  processorCode?: string;
  iframe?: {
    url?: string;
    type?: "hidden" | "visible";
  };
}

export class ChargesResource extends Resource {
  public create(body: CreateS2SChargeRequest, options?: RequestOptions) {
    return this.request<CreateS2SChargeResponse>("POST", "/api/s2s/1.0/nets/charges", body, options);
  }

  public authorize(chargeId: string, body: AuthorizeS2SChargeRequest, options?: RequestOptions) {
    return this.request<AuthorizeS2SChargeResponse>(
      "POST",
      `/api/s2s/1.0/nets/charges/${chargeId}/authorizations`,
      body,
      options
    );
  }
}
