import { describe, expect, test } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';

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
