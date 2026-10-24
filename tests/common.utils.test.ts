import { describe, test, expect } from '@jest/globals';
import { isString, isNumber } from '../src/utils/common.utils';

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

describe('isNumber', () => {
  test('return true for a number', () => {
    expect(isNumber(1)).toBe(true);
  });

  test('returns false for other types', () => {
    expect(isNumber('')).toBe(false);
    expect(isNumber('a')).toBe(false);
    expect(isNumber(null)).toBe(false);
    expect(isNumber(undefined)).toBe(false);
    expect(isNumber(NaN)).toBe(false);
  });
});
