import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreateSubscriptionRequest {
  name: string;
  frequency: "daily" | "weekly" | "monthly" | "annual";
  amount: number;
  currency: string;
  trialDays?: number;
  reference?: string;
  startDateTime?: string;
  endDateTime?: string;
  notifyBeforeExpiration?: "oneWeekBefore" | "fiveDaysBefore" | "threeDaysBefore" | "doNotNotify";
  notificationChannel?: "sms" | "email" | "both";
  maxChargeAttempts?: number;
  hoursBetweenAttempts?: number;
}

export interface CreateSubscriptionResponse {
  id?: string;
}

export interface SearchSubscriptionsQuery {
  limit?: number;
  dateFrom?: string;
  dateTo?: string;
  name?: string;
}

export class SubscriptionsResource extends Resource {
  public create(body: CreateSubscriptionRequest, options?: RequestOptions) {
    return this.request<CreateSubscriptionResponse>("POST", "/api/1.0/subscriptions", body, options);
  }

  public list(query?: SearchSubscriptionsQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/subscriptions",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }

  public get(subscriptionId: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/subscriptions/${subscriptionId}`, undefined, options);
  }
}
