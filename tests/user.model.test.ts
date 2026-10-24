import { expect, test } from '@jest/globals';
import { users } from '../src/models/user.model';

test('contains users with a valid structure', () => {
  expect(users).toHaveLength(7);

  for (const user of users) {
    expect(user.id).toEqual(expect.any(Number));
    expect(user.name).toEqual(expect.any(String));
    expect(user.email).toEqual(expect.any(String));
  }
});
