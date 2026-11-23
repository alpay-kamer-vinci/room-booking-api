import { describe, test, expect, beforeEach } from '@jest/globals';
import { rooms } from '../src/models/room.model';
import {
  generateNewIdRoom,
  isNewRoomDTO,
  isRoomDTO,
} from '../src/utils/rooms.utils';

const validNewRoom = {
  name: 'Room A',
  capacity: 12,
  floor: 2,
  equipment: ['projector', 'whiteboard'],
};

describe('isNewRoomDTO', () => {
  test('returns true for a valid new room', () => {
    expect(isNewRoomDTO(validNewRoom)).toBe(true);
  });

  test('accepts an empty equipment array', () => {
    expect(isNewRoomDTO({ ...validNewRoom, equipment: [] })).toBe(true);
  });

  test('returns a falsy value when the body is missing', () => {
    expect(isNewRoomDTO(undefined)).toBeFalsy();
    expect(isNewRoomDTO(null)).toBeFalsy();
  });

  test('returns false when name is not a string', () => {
    expect(isNewRoomDTO({ ...validNewRoom, name: 12 })).toBe(false);
  });

  test('returns false when capacity is not a number', () => {
    expect(isNewRoomDTO({ ...validNewRoom, capacity: '12' })).toBe(false);
  });

  test('returns false when capacity is not greater than 0', () => {
    expect(isNewRoomDTO({ ...validNewRoom, capacity: 0 })).toBe(false);
    expect(isNewRoomDTO({ ...validNewRoom, capacity: -5 })).toBe(false);
  });

  test('returns false when floor is not a number', () => {
    expect(isNewRoomDTO({ ...validNewRoom, floor: '2' })).toBe(false);
  });

  test('returns false when equipment is not an array', () => {
    expect(isNewRoomDTO({ ...validNewRoom, equipment: 'projector' })).toBe(
      false,
    );
  });

  test('returns false when equipment contains a non-string value', () => {
    expect(isNewRoomDTO({ ...validNewRoom, equipment: ['projector', 3] })).toBe(
      false,
    );
  });
});

describe('isRoomDTO', () => {
  test('returns true for a valid room with an id', () => {
    expect(isRoomDTO({ id: 1, ...validNewRoom })).toBe(true);
  });

  test('returns false when the id is missing', () => {
    expect(isRoomDTO(validNewRoom)).toBe(false);
  });

  test('returns false when the id is not a number', () => {
    expect(isRoomDTO({ id: '1', ...validNewRoom })).toBe(false);
  });

  test('returns false when the room fields are invalid', () => {
    expect(isRoomDTO({ id: 1, ...validNewRoom, capacity: 0 })).toBe(false);
  });

  test('returns a falsy value when the body is missing', () => {
    expect(isRoomDTO(undefined)).toBeFalsy();
  });
});

describe('generateNewIdRoom', () => {
  beforeEach(() => {
    rooms.length = 0;
  });

  test('returns 1 when there is no room', () => {
    expect(generateNewIdRoom()).toBe(1);
  });

  test('returns the highest id + 1', () => {
    rooms.push(
      { id: 1, ...validNewRoom },
      { id: 5, ...validNewRoom },
      { id: 3, ...validNewRoom },
    );

    expect(generateNewIdRoom()).toBe(6);
  });
});
