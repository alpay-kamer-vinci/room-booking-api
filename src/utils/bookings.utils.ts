import { Booking } from '../models/booking.model';

export function getBookingIds(bookings: Booking[]): number[] {
  return bookings.map((booking) => booking.id);
}
