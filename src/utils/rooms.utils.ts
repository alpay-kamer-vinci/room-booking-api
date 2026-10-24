import { NewRoom, rooms } from '../models/rooms.model';
import { isString } from './common.utils';

export function isNewRoom(obj: any): obj is NewRoom {
  return (
    obj &&
    typeof obj.name === 'string' &&
    typeof obj.capacity === 'number' &&
    obj.capacity > 0 &&
    typeof obj.floor === 'number' &&
    Array.isArray(obj.equipment) &&
    obj.equipment.every(isString)
  );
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
