import { describe, test, expect, beforeEach } from '@jest/globals';
import { rooms } from '../src/models/rooms.model';
import { isNewRoom, generateNewIdRoom, isRoom } from '../src/utils/rooms.utils';

describe('isNewRoom', () => {
  const validRoom = {
    name: 'Room A',
    capacity: 12,
    floor: 2,
    equipment: ['projector', 'whiteboard'],
  };

  test('returns true for a valid room', () => {
    expect(isNewRoom(validRoom)).toBe(true);
  });

  test('accepts floor 0 and an empty equipment list', () => {
    expect(isNewRoom({ ...validRoom, floor: 0, equipment: [] })).toBe(true);
  });

  test('rejects a missing body', () => {
    expect(isNewRoom(undefined)).toBeFalsy();
  });

  test('rejects a missing field', () => {
    expect(isNewRoom({ capacity: 12, floor: 2, equipment: [] })).toBe(false);
  });

  test('rejects a capacity that is not greater than 0', () => {
    expect(isNewRoom({ ...validRoom, capacity: 0 })).toBe(false);
  });

  test('rejects fields with the wrong type', () => {
    expect(isNewRoom({ ...validRoom, name: 42 })).toBe(false);
    expect(isNewRoom({ ...validRoom, capacity: '12' })).toBe(false);
    expect(isNewRoom({ ...validRoom, floor: '1' })).toBe(false);
    expect(isNewRoom({ ...validRoom, equipment: 'projector' })).toBe(false);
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
      { id: 1, name: 'A', capacity: 1, floor: 0, equipment: [] },
      { id: 3, name: 'C', capacity: 1, floor: 0, equipment: [] },
    );

    expect(generateNewIdRoom()).toBe(4);
  });
});

describe('isRoom', () => {
  const validRoom = {
    name: 'Room A',
    capacity: 12,
    floor: 2,
    equipment: ['projector'],
  };

  test('accepts a room without id', () => {
    expect(isRoom(validRoom)).toBe(true);
  });

  test('accepts a room with a numeric id', () => {
    expect(isRoom({ ...validRoom, id: 1 })).toBe(true);
  });

  test('rejects an id that is not a number', () => {
    expect(isRoom({ ...validRoom, id: 'abc' })).toBe(false);
  });

  test('rejects a missing body', () => {
    expect(isRoom(undefined)).toBeFalsy();
  });

  test('rejects invalid room fields', () => {
    expect(isRoom({ ...validRoom, id: 1, capacity: 0 })).toBe(false);
    expect(isRoom({ id: 1, capacity: 12, floor: 2, equipment: [] })).toBe(
      false,
    );
  });
});
