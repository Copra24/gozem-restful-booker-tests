import { test, expect } from '../src/fixtures/api-fixtures';
import { validBooking, updatedBooking } from '../src/data/booking-data';
import { Booking, CreateBookingResponse } from '../src/types/booking.types';

test.describe('Booking lifecycle (restful-booker)', () => {
  let bookingId: number;
  let createdBooking: Booking;

  test('1. Create a booking', async ({ bookingApi }) => {
    const payload = validBooking();

    const response = await bookingApi.createBooking(payload);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as CreateBookingResponse;
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(payload);

    bookingId = body.bookingid;
    createdBooking = body.booking;
  });

  test('2. Get the booking created above', async ({ bookingApi }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const response = await bookingApi.getBooking(bookingId);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Booking;
    expect(body).toMatchObject(createdBooking);
  });

  test('3. Update the booking (checkout date and additional needs)', async ({ bookingApi, authToken }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const payload = updatedBooking(createdBooking);
    const response = await bookingApi.updateBooking(bookingId, payload, authToken);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Booking;
    expect(body.bookingdates.checkout).toBe(payload.bookingdates.checkout);
    expect(body.additionalneeds).toBe(payload.additionalneeds);
    expect(body.firstname).toBe(createdBooking.firstname);
    expect(body.bookingdates.checkin).toBe(createdBooking.bookingdates.checkin);

    createdBooking = body;
  });

  test('4. Get booking again and confirm the update persisted', async ({ bookingApi }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const response = await bookingApi.getBooking(bookingId);
    const body = (await response.json()) as Booking;
    expect(body.bookingdates.checkout).toBe(createdBooking.bookingdates.checkout);
    expect(body.additionalneeds).toBe(createdBooking.additionalneeds);
  });

  test('5. Partially update the booking (PATCH - price only)', async ({ bookingApi, authToken }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const response = await bookingApi.partialUpdateBooking(bookingId, { totalprice: 250 }, authToken);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Booking;
    expect(body.totalprice).toBe(250);
    expect(body.firstname).toBe(createdBooking.firstname);
    expect(body.bookingdates.checkout).toBe(createdBooking.bookingdates.checkout);

    createdBooking = body;
  });

  test('6. Delete the booking', async ({ bookingApi, authToken }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const response = await bookingApi.deleteBooking(bookingId, authToken);
    expect([200, 201]).toContain(response.status());
  });

  test('7. Confirm the deleted booking no longer exists', async ({ bookingApi }) => {
    test.skip(!bookingId, 'Depends on booking created in test 1');

    const response = await bookingApi.getBooking(bookingId);
    expect(response.status()).toBe(404);
  });
});
