import { describe, test, expect } from '@jest/globals';
import { RoomMapper } from '../src/mappers/room.mapper';

const room = {
  id: 1,
  name: 'Room A',
  capacity: 12,
  floor: 2,
  equipment: ['projector', 'whiteboard'],
};

describe('RoomMapper', () => {
  test('toRoom returns a room with the same fields', () => {
    expect(RoomMapper.toRoom(room)).toEqual(room);
  });

  test('toRoom keeps only the room fields', () => {
    const body: any = { ...room, admin: true };

    expect(RoomMapper.toRoom(body)).toEqual(room);
  });

  test('toNewRoom returns the room fields without id', () => {
    const body: any = { ...room, admin: true };

    expect(RoomMapper.toNewRoom(body)).toEqual({
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    });
  });

  test('toRoomDTO returns the room fields with the id', () => {
    expect(RoomMapper.toRoomDTO(room)).toEqual(room);
  });
});
