export interface Booking {
  id: number;
  roomId: number;
  userId: number;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
}

export interface NewBooking {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface BookingDto {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface NewBookingDto {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export const bookings: Booking[] = [];
