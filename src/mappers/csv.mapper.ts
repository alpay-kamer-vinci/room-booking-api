import { Room } from '../models/room.model';
import { User } from '../models/user.model';
import { Booking } from '../models/booking.model';
import { BookingCsvDto, RoomCsvDto, UserCsvDto } from '../models/csv.model';

export const ROOM_CSV_COLUMNS: (keyof RoomCsvDto)[] = [
  'id',
  'name',
  'capacity',
  'floor',
  'equipment',
];

// Maps a room to the flat row exposed in the CSV export
export function toRoomCsvDto(room: Room): RoomCsvDto {
  return {
    id: String(room.id),
    name: room.name,
    capacity: String(room.capacity),
    floor: String(room.floor),
    equipment: room.equipment.join(','),
  };
}

export const USER_CSV_COLUMNS: (keyof UserCsvDto)[] = ['id', 'name', 'email'];

// Maps a user to the flat row exposed in the CSV export
export function toUserCsvDto(user: User): UserCsvDto {
  return { id: String(user.id), name: user.name, email: user.email };
}

export const BOOKING_CSV_COLUMNS: (keyof BookingCsvDto)[] = [
  'id',
  'roomId',
  'userId',
  'date',
  'startTime',
  'endTime',
];

// Maps a booking to the flat row exposed in the CSV export
export function toBookingCsvDto(booking: Booking): BookingCsvDto {
  return {
    id: String(booking.id),
    roomId: String(booking.roomId),
    userId: String(booking.userId),
    date: booking.date,
    startTime: booking.startTime,
    endTime: booking.endTime,
  };
}
