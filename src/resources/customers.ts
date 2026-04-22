import { Resource } from "../resource";
import type { RequestOptions } from "../types";

export interface CreateCustomerRequest {
  fullName?: string;
  emailAddress?: string;
  mobileNumber?: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface CreateCustomerResponse {
  id?: string;
}

export interface SearchCustomersQuery {
  limit?: number;
  startingAfterId?: string;
  endingBeforeId?: string;
  emailAddress?: string;
  fullName?: string;
  mobileNumber?: string;
}

export class CustomersResource extends Resource {
  public create(body: CreateCustomerRequest, options?: RequestOptions) {
    return this.request<CreateCustomerResponse>("POST", "/api/1.0/customers", body, options);
  }

  public list(query?: SearchCustomersQuery, options?: RequestOptions) {
    return this.request<{ totalCount?: number; hasMore?: boolean; results?: unknown[] }>(
      "GET",
      "/api/1.0/customers",
      undefined,
      {
        ...options,
        query: { ...(options?.query ?? {}), ...(query ?? {}) }
      }
    );
  }

  public get(customerId: string, options?: RequestOptions) {
    return this.request<unknown>("GET", `/api/1.0/customers/${customerId}`, undefined, options);
  }

  public listPaymentMethods(customerId: string, deleted?: boolean, options?: RequestOptions) {
    return this.request<unknown[]>("GET", `/api/1.0/customers/${customerId}/paymentmethods`, undefined, {
      ...options,
      query: { ...(options?.query ?? {}), deleted }
    });
  }

  public deletePaymentMethod(customerId: string, paymentMethodId: string, options?: RequestOptions) {
    return this.request<void>(
      "DELETE",
      `/api/1.0/customers/${customerId}/paymentmethods/${paymentMethodId}`,
      undefined,
      options
    );
  }
}
