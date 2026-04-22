import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface SearchTransactionsQuery {
  limit?: number;
  startingAfterId?: string;
  endingBeforeId?: string;
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
  processorConfigurationId?: string;
  processingDateFrom?: string;
  processingDateTo?: string;
  payoutId?: string;
  type?:
    | "payment"
    | "refund"
    | "refundFailure"
    | "payout"
    | "reservedFunds"
    | "disputed"
    | "disputedWon"
    | "disputedLost"
    | "reversalRefund"
    | "reversalDisputeLost"
    | "reversalPayment";
  referenceId?: string;
}

export class TransactionsResource extends Resource {
  public list(query?: SearchTransactionsQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/transactions",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }
}
