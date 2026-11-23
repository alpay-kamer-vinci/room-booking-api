import { NewRoomDTO, RoomDTO, rooms } from '../models/room.model';
import { isNumber, isString } from './common.utils';

export function isNewRoomDTO(obj: any): obj is NewRoomDTO {
  return (
    obj &&
    isString(obj.name) &&
    isNumber(obj.capacity) &&
    obj.capacity > 0 &&
    isNumber(obj.floor) &&
    Array.isArray(obj.equipment) &&
    obj.equipment.every(isString)
  );
}

export function isRoomDTO(obj: any): obj is RoomDTO {
  return obj && isNumber(obj.id) && isNewRoomDTO(obj);
}

export function generateNewIdRoom(): number {
  let id: number = 0;

  for (const room of rooms) {
    if (room.id > id) {
      id = room.id;
    }
  }

  return id + 1;
}
