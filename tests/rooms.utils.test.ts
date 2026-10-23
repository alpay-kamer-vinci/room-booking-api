import { describe, test, expect } from '@jest/globals';
import { isString } from '../src/utils/rooms.utils';

describe('isString', () => {
  test('returns true for a string', () => {
    expect(isString('room')).toBe(true);
    expect(isString('')).toBe(true);
  });

  test('returns false for other types', () => {
    expect(isString(undefined)).toBe(false);
    expect(isString(42)).toBe(false);
    expect(isString(null)).toBe(false);
    expect(isString(['a', 'b'])).toBe(false);
    expect(isString({ name: 'room' })).toBe(false);
  });
});
