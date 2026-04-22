export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryValue = string | number | boolean | null | undefined;

export type QueryParams = Record<string, QueryValue>;

export interface ClientConfig {
  submerchantId: string;
  submerchantApiKey: string;
  baseUrl?: string;
  liveMode?: boolean;
  timeoutMs?: number;
  maxRetries?: number;
  userAgent?: string;
}

export interface RequestOptions {
  query?: QueryParams;
  headers?: Record<string, string>;
  liveMode?: boolean;
  timeoutMs?: number;
  maxRetries?: number;
}

export interface ApiProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  [key: string]: unknown;
}

export interface S2SCard {
  cardHolder: string;
  cardNumber: string;
  expirationMonth: string;
  expirationYear: string;
  securityCode?: string;
  savePaymentMethod?: boolean;
}
