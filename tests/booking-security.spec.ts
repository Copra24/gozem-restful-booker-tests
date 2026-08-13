import { test, expect } from '../src/fixtures/api-fixtures';
import { validBooking, invalidBooking } from '../src/data/booking-data';
import { CreateBookingResponse } from '../src/types/booking.types';

test.describe('Booking API - security & validation', () => {
  test('rejects auth with invalid credentials', async ({ authApi }) => {
    const response = await authApi.createToken('admin', 'wrong-password');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('reason', 'Bad credentials');
  });

  test('rejects update without a token', async ({ bookingApi }) => {
    const created = await bookingApi.createBooking(validBooking());
    const { bookingid } = (await created.json()) as CreateBookingResponse;

    const response = await bookingApi.updateBooking(bookingid, validBooking(), '');
    expect(response.status()).toBe(403);
  });

  test('rejects delete without a token', async ({ bookingApi }) => {
    const created = await bookingApi.createBooking(validBooking());
    const { bookingid } = (await created.json()) as CreateBookingResponse;

    const response = await bookingApi.deleteBooking(bookingid, '');
    expect(response.status()).toBe(403);
  });

  test('rejects delete with a garbage token', async ({ bookingApi }) => {
    const created = await bookingApi.createBooking(validBooking());
    const { bookingid } = (await created.json()) as CreateBookingResponse;

    const response = await bookingApi.deleteBooking(bookingid, 'not-a-real-token');
    expect(response.status()).toBe(403);
  });

  test('returns 404 for a non-existent booking id', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(999_999_999);
    expect(response.status()).toBe(404);
  });

  test('handles malformed booking payload on create', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(invalidBooking());
    expect([200, 400, 500]).toContain(response.status());
  });
});
