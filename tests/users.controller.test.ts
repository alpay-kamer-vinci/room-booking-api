import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { users } from '../src/models/user.model';

beforeEach(() => {
  users.length = 7;
});

describe('GET /users', () => {
  test('returns all users', async () => {
    const res = await request(app).get('/users');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(7);
    expect(res.body[0]).toEqual({
      id: 1,
      name: 'Alpay Kamer',
      email: 'alpay.kamer@example.com',
    });
  });
});

describe('POST /users', () => {
  test('creates a user', async () => {
    const res = await request(app).post('/users').send({
      name: 'New User',
      email: 'new.user@example.com',
    });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: 8,
      name: 'New User',
      email: 'new.user@example.com',
    });
  });

  test('rejects an invalid user', async () => {
    const res = await request(app).post('/users').send({
      name: 'New User',
    });

    expect(res.status).toBe(400);
  });
});
