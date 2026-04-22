import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreatePaymentRequest {
  reference: string;
  amount: number;
  currency: string;
  callbackUrl?: string;
  payNowDisabled?: boolean;
  shipmentRequired?: boolean;
  useEmbed?: boolean;
  embedSettings?: { language?: string; theme?: "light" | "dark" };
  customer?: Record<string, unknown>;
  subChannelData?: { type?: "plugin" | "s2S" | "wallet301"; description?: string };
  returnUrls?: { returnUrl?: string; cancelUrl?: string; failedUrl?: string };
  metadata?: Record<string, string | number | boolean | null>;
}

export interface CreatePaymentResponse {
  id?: string;
  customerId?: string;
  redirectUrl?: string;
}

export interface UpdatePaymentRequest {
  reference?: string;
  amount?: number;
  currency?: string;
  callbackUrl?: string;
  shipmentRequired?: boolean;
  customer?: Record<string, unknown>;
  metadata?: Record<string, string | number | boolean | null>;
}

export class PaymentsResource extends Resource {
  public create(body: CreatePaymentRequest, options?: RequestOptions) {
    return this.request<CreatePaymentResponse>("POST", "/api/1.0/payments", body, options);
  }

  public get(paymentId: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/payments/${paymentId}`, undefined, options);
  }

  public update(paymentId: string, body: UpdatePaymentRequest, options?: RequestOptions) {
    return this.request<void>("PATCH", `/api/1.0/payments/${paymentId}`, body, options);
  }
}
