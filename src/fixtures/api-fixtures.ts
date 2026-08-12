import { test as base } from '@playwright/test';
import { BookingApi } from '../api/BookingApi';
import { AuthApi } from '../api/AuthApi';

type ApiFixtures = {
  bookingApi: BookingApi;
  authApi: AuthApi;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  authToken: async ({ authApi }, use) => {
    const token = await authApi.getToken();
    await use(token);
  },
});

export { expect } from '@playwright/test';
