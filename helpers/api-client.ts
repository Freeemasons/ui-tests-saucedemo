import { APIRequestContext } from '@playwright/test';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token?: string;
  error?: string;
}

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await this.request.post('/login', { data });
    // Если у тебя API возвращает 200/401, а не бросает ошибку
    const body = await response.json().catch(() => ({}));
    return body as LoginResponse;
  }
}