import { NewRoom, Room, rooms } from '../models/rooms.model';
import { isNumber, isString } from './common.utils';

export function isNewRoom(obj: any): obj is NewRoom {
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

export function isRoom(obj: any): obj is Room {
  return obj && (obj.id === undefined || isNumber(obj.id)) && isNewRoom(obj);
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
