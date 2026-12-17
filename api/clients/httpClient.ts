import { APIRequestContext } from '@playwright/test';

export class HttpClient {
  constructor(private request: APIRequestContext) {}

  async get<T>(url: string): Promise<T> {
    const response = await this.request.get(url);
    return this.handle<T>(response);
  }

  async post<T>(url: string, data: unknown): Promise<T> {
    const response = await this.request.post(url, { data });
    return this.handle<T>(response);
  }

  async put<T>(url: string, data: unknown): Promise<T> {
    const response = await this.request.put(url, { data });
    return this.handle<T>(response);
  }

  async delete(url: string): Promise<void> {
    const response = await this.request.delete(url);
    if (!response.ok()) {
      throw new Error(`DELETE ${url} failed: ${response.status()}`);
    }
  }

  private async handle<T>(response: any): Promise<T> {
    if (!response.ok()) {
      throw new Error(`Request failed: ${response.status()} ${response.statusText()}`);
    }
    return response.json() as Promise<T>;
  }
}
