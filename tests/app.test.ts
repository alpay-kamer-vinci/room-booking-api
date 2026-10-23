import { test, expect } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';

test('unknown route returns 404', async () => {
  const res = await request(app).get('/unknown');

  expect(res.status).toBe(404);
});
