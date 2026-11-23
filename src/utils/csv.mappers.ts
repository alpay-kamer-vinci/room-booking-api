import { Room } from '../models/room.model';
import { User } from '../models/user.model';
import { RoomCsvDto, UserCsvDto } from '../models/csv.dto';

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
