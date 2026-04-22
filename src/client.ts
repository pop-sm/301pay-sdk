import { HttpClient } from "./http";
import type { ClientConfig, HttpMethod, RequestOptions } from "./types";
import { AccountResource } from "./resources/account";
import { ChargesResource } from "./resources/charges";
import { CustomersResource } from "./resources/customers";
import { DisputesResource } from "./resources/disputes";
import { PaymentsResource } from "./resources/payments";
import { PayoutsResource } from "./resources/payouts";
import { RefundsResource } from "./resources/refunds";
import { SubscribersResource } from "./resources/subscribers";
import { SubscriptionsResource } from "./resources/subscriptions";
import { TransactionsResource } from "./resources/transactions";

const DEFAULT_BASE_URL = "https://api.301pay.sm";
const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_RETRIES = 1;

export class Client301Pay {
  private readonly config: Required<Omit<ClientConfig, "liveMode">> & { liveMode: boolean };
  private readonly httpClient: HttpClient;

  public readonly account: AccountResource;
  public readonly charges: ChargesResource;
  public readonly customers: CustomersResource;
  public readonly disputes: DisputesResource;
  public readonly payments: PaymentsResource;
  public readonly payouts: PayoutsResource;
  public readonly refunds: RefundsResource;
  public readonly subscribers: SubscribersResource;
  public readonly subscriptions: SubscriptionsResource;
  public readonly transactions: TransactionsResource;

  public constructor(config: ClientConfig) {
    if (!config.submerchantId || !config.submerchantApiKey) {
      throw new Error("Both submerchantId and submerchantApiKey are required.");
    }

    this.config = {
      submerchantId: config.submerchantId,
      submerchantApiKey: config.submerchantApiKey,
      baseUrl: config.baseUrl ?? DEFAULT_BASE_URL,
      liveMode: config.liveMode ?? false,
      timeoutMs: config.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      maxRetries: config.maxRetries ?? DEFAULT_MAX_RETRIES,
      userAgent: config.userAgent ?? "301pay-sdk"
    };

    this.httpClient = new HttpClient();

    this.account = new AccountResource(this);
    this.charges = new ChargesResource(this);
    this.customers = new CustomersResource(this);
    this.disputes = new DisputesResource(this);
    this.payments = new PaymentsResource(this);
    this.payouts = new PayoutsResource(this);
    this.refunds = new RefundsResource(this);
    this.subscribers = new SubscribersResource(this);
    this.subscriptions = new SubscriptionsResource(this);
    this.transactions = new TransactionsResource(this);
  }

  public request<TResponse>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<TResponse> {
    const liveMode = options?.liveMode ?? this.config.liveMode;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "x-SubmerchantId": this.config.submerchantId,
      "x-SubmerchantApiKey": this.config.submerchantApiKey,
      "x-LiveMode": String(liveMode),
      "User-Agent": this.config.userAgent,
      ...(options?.headers ?? {})
    };

    return this.httpClient.request<TResponse>({
      method,
      path,
      baseUrl: this.config.baseUrl,
      query: options?.query,
      headers,
      body,
      timeoutMs: options?.timeoutMs ?? this.config.timeoutMs,
      maxRetries: options?.maxRetries ?? this.config.maxRetries
    });
  }
}
