import { APIRequestContext, APIResponse } from '@playwright/test';
import { Booking, PartialBooking } from '../types/booking.types';

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  async getBookingIds(params?: Record<string, string>): Promise<APIResponse> {
    return this.request.get('/booking', { params });
  }

  async getBooking(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async createBooking(booking: Booking | PartialBooking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  async updateBooking(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  async partialUpdateBooking(id: number, booking: PartialBooking, token: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  async deleteBooking(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
  }

  async ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }
}
