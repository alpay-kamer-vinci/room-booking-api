import { NewUserDTO, User, users } from '../models/user.model';
import { isNumber, isString } from './common.utils';

export function isNewUser(value: unknown): value is NewUserDTO {
  if (typeof value !== 'object' || value === null) return false;

  const user = value as Record<string, unknown>;

  return (
    isString(user.name) &&
    user.name.length > 0 &&
    isString(user.email) &&
    user.email.length > 0
  );
}

export function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false;

  const user = value as Record<string, unknown>;

  return (
    isNumber(user.id) &&
    isString(user.name) &&
    user.name.length > 0 &&
    isString(user.email) &&
    user.email.length > 0
  );
}

export function generateNewIdUser(): number {
  return Math.max(...users.map((user) => user.id)) + 1;
}
