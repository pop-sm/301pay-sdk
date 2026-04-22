import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface SearchDisputesQuery {
  limit?: number;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
  isOpen?: boolean;
}

export class DisputesResource extends Resource {
  public list(query?: SearchDisputesQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/disputes",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }

  public get(id: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/disputes/${id}`, undefined, options);
  }
}
