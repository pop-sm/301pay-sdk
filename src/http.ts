import { fetch } from "undici";

import {
  ApiError,
  AuthError,
  RateLimitError
} from "./errors";
import type { ApiProblemDetails, HttpMethod, QueryParams } from "./types";

interface HttpRequestConfig {
  method: HttpMethod;
  path: string;
  baseUrl: string;
  query?: QueryParams;
  headers: Record<string, string>;
  body?: unknown;
  timeoutMs: number;
  maxRetries: number;
}

const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toQueryString(query?: QueryParams): string {
  if (!query) {
    return "";
  }

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined) {
      continue;
    }
    params.append(key, String(value));
  }

  const raw = params.toString();
  return raw.length > 0 ? `?${raw}` : "";
}

function isProblemDetails(value: unknown): value is ApiProblemDetails {
  return typeof value === "object" && value !== null;
}

function isRetryableStatus(status: number): boolean {
  return RETRYABLE_STATUS.has(status);
}

export class HttpClient {
  public async request<TResponse>(config: HttpRequestConfig): Promise<TResponse> {
    const url = `${config.baseUrl}${config.path}${toQueryString(config.query)}`;

    let attempt = 0;
    while (true) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), config.timeoutMs);

      try {
        const response = await fetch(url, {
          method: config.method,
          headers: config.headers,
          body: config.body === undefined ? undefined : JSON.stringify(config.body),
          signal: controller.signal
        });

        clearTimeout(timeout);

        const text = await response.text();
        let parsed: unknown = undefined;

        if (text.length > 0) {
          try {
            parsed = JSON.parse(text);
          } catch {
            parsed = text;
          }
        }

        if (response.ok) {
          return parsed as TResponse;
        }

        const retryable = isRetryableStatus(response.status);
        if (retryable && attempt < config.maxRetries) {
          attempt += 1;
          await delay(Math.min(200 * 2 ** attempt, 2000));
          continue;
        }

        const problemDetails = isProblemDetails(parsed) ? parsed : undefined;
        const base = {
          status: response.status,
          endpoint: config.path,
          responseBody: parsed,
          retryable,
          problemDetails
        };

        if (response.status === 401) {
          throw new AuthError(base);
        }
        if (response.status === 429) {
          throw new RateLimitError(base);
        }

        throw new ApiError({
          ...base,
          message: `API request failed with status ${response.status}`
        });
      } catch (error) {
        clearTimeout(timeout);

        const isNetworkFailure = !(error instanceof ApiError);
        if (isNetworkFailure && attempt < config.maxRetries) {
          attempt += 1;
          await delay(Math.min(200 * 2 ** attempt, 2000));
          continue;
        }

        if (error instanceof Error) {
          throw error;
        }

        throw new Error("Unknown network error while calling API");
      }
    }
  }
}
