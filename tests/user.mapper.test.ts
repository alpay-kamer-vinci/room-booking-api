import { expect, test } from '@jest/globals';
import { UserMapper } from '../src/mappers/user.mapper';
import { User } from '../src/models/user.model';

const user: User = {
  id: 1,
  name: 'Alpay Kamer',
  email: 'alpay.kamer@example.com',
};

test('toDto maps a user to a DTO', () => {
  expect(UserMapper.toDto(user)).toEqual({
    id: 1,
    name: 'Alpay Kamer',
    email: 'alpay.kamer@example.com',
  });
});

test('toDto returns a new object', () => {
  expect(UserMapper.toDto(user)).not.toBe(user);
});

test('fromDto maps a DTO to a user', () => {
  const dto = UserMapper.toDto(user);

  expect(UserMapper.fromDto(dto)).toEqual(user);
});

test('fromDto keeps only the DTO fields', () => {
  const dtoWithExtra = { ...UserMapper.toDto(user), extra: 'ignored' };

  expect(UserMapper.fromDto(dtoWithExtra)).toEqual(user);
});

test('fromNewDto maps an input DTO without an id', () => {
  expect(
    UserMapper.fromNewDto({
      name: 'Alpay Kamer',
      email: 'alpay.kamer@example.com',
    }),
  ).toEqual({
    name: 'Alpay Kamer',
    email: 'alpay.kamer@example.com',
  });
});
