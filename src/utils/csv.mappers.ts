import { Room } from '../models/room.model';
import { RoomCsvDto } from '../models/csv.dto';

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
