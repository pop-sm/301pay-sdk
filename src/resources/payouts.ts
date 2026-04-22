import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface SearchPayoutsQuery {
  limit?: number;
  startingAfterId?: string;
  endingBeforeId?: string;
  dateFrom?: string;
  dateTo?: string;
  payoutId?: string;
  status?: string;
  amountMin?: number;
  amountMax?: number;
  processorConfigurationId?: string;
  "searchSettlment.limit"?: number;
  "searchSettlment.startingAfterId"?: string;
  "searchSettlment.endingBeforeId"?: string;
}

export class PayoutsResource extends Resource {
  public list(query?: SearchPayoutsQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/payouts",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }
}
