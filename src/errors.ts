import type { ApiProblemDetails } from "./types";

export class ApiError extends Error {
  public readonly status: number;
  public readonly endpoint: string;
  public readonly responseBody: unknown;
  public readonly problemDetails?: ApiProblemDetails;
  public readonly retryable: boolean;

  public constructor(params: {
    message: string;
    status: number;
    endpoint: string;
    responseBody: unknown;
    retryable: boolean;
    problemDetails?: ApiProblemDetails;
  }) {
    super(params.message);
    this.name = "ApiError";
    this.status = params.status;
    this.endpoint = params.endpoint;
    this.responseBody = params.responseBody;
    this.retryable = params.retryable;
    this.problemDetails = params.problemDetails;
  }
}

export class AuthError extends ApiError {
  public constructor(base: Omit<ConstructorParameters<typeof ApiError>[0], "message">) {
    super({ ...base, message: "Authentication failed" });
    this.name = "AuthError";
  }
}

export class RateLimitError extends ApiError {
  public constructor(base: Omit<ConstructorParameters<typeof ApiError>[0], "message">) {
    super({ ...base, message: "Rate limit exceeded" });
    this.name = "RateLimitError";
  }
}

export class GatewayDeclineError extends Error {
  public readonly gatewayCode?: string;
  public readonly processorCode?: string;

  public constructor(message: string, gatewayCode?: string, processorCode?: string) {
    super(message);
    this.name = "GatewayDeclineError";
    this.gatewayCode = gatewayCode;
    this.processorCode = processorCode;
  }
}
