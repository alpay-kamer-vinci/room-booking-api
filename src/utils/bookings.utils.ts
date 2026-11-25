import { Booking, NewBooking, NewBookingDto } from '../models/booking.model';

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export function getBookingIds(bookings: Booking[]): number[] {
  return bookings.map((booking) => booking.id);
}

export function getBookingsRoomIds(bookings: Booking[]): number[] {
  return [...new Set(bookings.map((booking) => booking.roomId))];
}

export function roomHasBookings(bookings: Booking[], roomId: number): boolean {
  return bookings.some((booking) => booking.roomId === roomId);
}

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function generateNewIdBooking(bookings: Booking[]): number {
  return Math.max(0, ...getBookingIds(bookings)) + 1;
}

export function isNewBooking(body: unknown): body is NewBookingDto {
  const b = body as NewBookingDto;
  return (
    typeof b === 'object' &&
    b !== null &&
    typeof b.roomId === 'number' &&
    typeof b.userId === 'number' &&
    typeof b.date === 'string' &&
    DATE_REGEX.test(b.date) &&
    typeof b.startTime === 'string' &&
    TIME_REGEX.test(b.startTime) &&
    typeof b.endTime === 'string' &&
    TIME_REGEX.test(b.endTime) &&
    timeToMinutes(b.startTime) < timeToMinutes(b.endTime)
  );
}

export function hasOverlap(
  existingBookings: Booking[],
  candidate: NewBooking,
  ignoreId?: number,
): boolean {
  const start = timeToMinutes(candidate.startTime);
  const end = timeToMinutes(candidate.endTime);

  return existingBookings.some(
    (booking) =>
      booking.id !== ignoreId &&
      booking.roomId === candidate.roomId &&
      booking.date === candidate.date &&
      start < timeToMinutes(booking.endTime) &&
      end > timeToMinutes(booking.startTime),
  );
}
