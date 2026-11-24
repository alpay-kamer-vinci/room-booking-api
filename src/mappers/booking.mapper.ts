import {
  Booking,
  BookingDto,
  NewBooking,
  NewBookingDto,
} from '../models/booking.model';

export function toBookingDto(booking: Booking): BookingDto {
  return {
    id: booking.id,
    roomId: booking.roomId,
    userId: booking.userId,
    date: booking.date,
    startTime: booking.startTime,
    endTime: booking.endTime,
  };
}

export function toBookingDtos(bookings: Booking[]): BookingDto[] {
  return bookings.map(toBookingDto);
}

export function toNewBooking(dto: NewBookingDto): NewBooking {
  return {
    roomId: dto.roomId,
    userId: dto.userId,
    date: dto.date,
    startTime: dto.startTime,
    endTime: dto.endTime,
  };
}

export function toBooking(id: number, newBooking: NewBooking): Booking {
  return { id, ...newBooking };
}
