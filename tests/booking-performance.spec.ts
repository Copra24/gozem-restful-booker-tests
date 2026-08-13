import { test, expect } from '../src/fixtures/api-fixtures';
import { validBooking } from '../src/data/booking-data';
const MAX_RESPONSE_TIME_MS = 3000;

test.describe('Booking API - response time', () => {
  test('ping responds quickly', async ({ bookingApi }) => {
    const start = Date.now();
    const response = await bookingApi.ping();
    const duration = Date.now() - start;

    expect(response.status()).toBe(201);
    expect(duration).toBeLessThan(MAX_RESPONSE_TIME_MS);
  });

  test('create booking responds within threshold', async ({ bookingApi }) => {
    const start = Date.now();
    const response = await bookingApi.createBooking(validBooking());
    const duration = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(MAX_RESPONSE_TIME_MS);
  });

  test('get booking ids responds within threshold', async ({ bookingApi }) => {
    const start = Date.now();
    const response = await bookingApi.getBookingIds();
    const duration = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(MAX_RESPONSE_TIME_MS);
  });
});
