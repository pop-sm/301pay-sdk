import type { HttpMethod, RequestOptions } from "./types";
import type { Client301Pay } from "./client";

export abstract class Resource {
  protected readonly client: Client301Pay;

  public constructor(client: Client301Pay) {
    this.client = client;
  }

  protected request<TResponse>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<TResponse> {
    return this.client.request<TResponse>(method, path, body, options);
  }
}
