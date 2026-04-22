import { Resource } from "../resource";

export class AccountResource extends Resource {
  public get() {
    return this.request<{ paymentMethods?: Array<{ id?: string; name?: string; currencies?: string[] }> }>(
      "GET",
      "/api/1.0/account"
    );
  }

  public getConfigurations(paymentMethod: string) {
    return this.request<Array<{ configurationId?: string; isActive?: boolean }>>(
      "GET",
      `/api/1.0/account/configurations/${paymentMethod}`
    );
  }

  public activateConfiguration(paymentMethod: string, configurationId: string) {
    return this.request<void>(
      "PUT",
      `/api/1.0/account/configurations/${paymentMethod}/${configurationId}/active`
    );
  }
}
