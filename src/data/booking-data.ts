import { Booking, PartialBooking } from '../types/booking.types';
export const validBooking = (overrides: PartialBooking = {}): Booking => ({
  firstname: 'Jim',
  lastname: 'Brown',
  totalprice: 111,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-01-01',
    checkout: '2026-01-10',
  },
  additionalneeds: 'Breakfast',
  ...overrides,
});

export const updatedBooking = (base: Booking): Booking => ({
  ...base,
  bookingdates: {
    ...base.bookingdates,
    checkout: '2026-02-15',
  },
  additionalneeds: 'Late checkout',
});

export const invalidBooking = (): PartialBooking => ({
  firstname: '',
  lastname: 'Brown',
  totalprice: 'not-a-number' as unknown as number,
  depositpaid: true,
});
