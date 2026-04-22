import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreateRefundRequest {
  paymentId: string;
  amount: number;
  description?: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface CreateRefundResponse {
  id?: string;
}

export class RefundsResource extends Resource {
  public create(body: CreateRefundRequest, options?: RequestOptions) {
    return this.request<CreateRefundResponse>("POST", "/api/1.0/refunds", body, options);
  }

  public list(paymentId: string, options?: RequestOptions) {
    return this.request<{ refunds?: unknown[] }>("GET", "/api/1.0/refunds", undefined, {
      ...options,
      query: { ...(options?.query ?? {}), paymentId }
    });
  }

  public get(refundId: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/refunds/${refundId}`, undefined, options);
  }
}
