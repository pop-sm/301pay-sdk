import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreateSubscriberRequest {
  subscriptionId?: string;
  customerId?: string;
  returnUrls?: {
    returnUrl?: string;
    cancelUrl?: string;
  };
  metadata?: Record<string, string | number | boolean | null>;
}

export interface CreateSubscriberResponse {
  id?: string;
  paymentSetupRedirectUrl?: string;
}

export interface SearchSubscribersQuery {
  limit?: number;
  dateFrom?: string;
  dateTo?: string;
  fullName?: string;
  externalId?: string;
}

export interface UpdateSubscriberRequest {
  status?: "created" | "activated" | "suspended" | "pastDue" | "canceled" | "completed";
}

export class SubscribersResource extends Resource {
  public create(body: CreateSubscriberRequest, options?: RequestOptions) {
    return this.request<CreateSubscriberResponse>("POST", "/api/1.0/subscribers", body, options);
  }

  public list(query?: SearchSubscribersQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/subscribers",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }

  public get(subscriberId: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/subscribers/${subscriberId}`, undefined, options);
  }

  public update(subscriberId: string, body: UpdateSubscriberRequest, options?: RequestOptions) {
    return this.request<void>("PUT", `/api/1.0/subscribers/${subscriberId}`, body, options);
  }
}
