import { APIRequestContext, APIResponse } from '@playwright/test';
import { AuthTokenResponse } from '../types/booking.types';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async createToken(username = 'admin', password = 'password123'): Promise<APIResponse> {
    return this.request.post('/auth', {
      data: { username, password },
    });
  }

  async getToken(username = 'admin', password = 'password123'): Promise<string> {
    const response = await this.createToken(username, password);
    if (!response.ok()) {
      throw new Error(`Auth failed: ${response.status()} ${await response.text()}`);
    }
    const body = (await response.json()) as AuthTokenResponse;
    return body.token;
  }
}
