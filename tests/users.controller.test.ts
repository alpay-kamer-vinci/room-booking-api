import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { users } from '../src/models/user.model';

const initialUsers = users.map((user) => ({ ...user }));

beforeEach(() => {
  users.splice(0, users.length, ...initialUsers.map((user) => ({ ...user })));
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

describe('GET /users/:id', () => {
  test('returns a user by id', async () => {
    const res = await request(app).get('/users/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: 1,
      name: 'Alpay Kamer',
      email: 'alpay.kamer@example.com',
    });
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).get('/users/abc');

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).get('/users/99');

    expect(res.status).toBe(404);
  });
});

describe('DELETE /users/:id', () => {
  test('deletes a user by id', async () => {
    const res = await request(app).delete('/users/1');

    expect(res.status).toBe(204);
    expect(users).toHaveLength(6);
    expect(users.some((user) => user.id === 1)).toBe(false);
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).delete('/users/abc');

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).delete('/users/99');

    expect(res.status).toBe(404);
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

describe('PUT /users/:id', () => {
  test('updates a user', async () => {
    const res = await request(app).put('/users/1').send({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).put('/users/abc').send({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(400);
  });

  test('rejects an invalid user', async () => {
    const res = await request(app).put('/users/1').send({
      name: 'Updated User',
    });

    expect(res.status).toBe(400);
  });

  test('rejects different ids', async () => {
    const res = await request(app).put('/users/1').send({
      id: 2,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).put('/users/99').send({
      id: 99,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(404);
  });
});
