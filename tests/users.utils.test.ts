import { describe, expect, test } from '@jest/globals';
import { isNewUser, isUser } from '../src/utils/users.utils';

describe('isNewUser', () => {
  test('rejects non-object values', () => {
    expect(isNewUser(null)).toBe(false);
    expect(isNewUser('not a user')).toBe(false);
  });
});

describe('isUser', () => {
  test('rejects non-object values', () => {
    expect(isUser(null)).toBe(false);
    expect(isUser('not a user')).toBe(false);
  });
});
