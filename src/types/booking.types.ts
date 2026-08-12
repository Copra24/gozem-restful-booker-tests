export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  [key: string]: unknown;
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export type PartialBooking = Partial<Booking>;

export interface CreateBookingResponse {
  bookingid: number;
  booking: Booking;
}

export interface BookingIdResult {
  bookingid: number;
}

export interface AuthTokenResponse {
  token: string;
}
