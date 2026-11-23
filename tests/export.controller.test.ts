import request from 'supertest';
import { beforeEach, expect, test } from '@jest/globals';
import { app } from '../src/app';
import { rooms } from '../src/models/room.model';

beforeEach(() => {
  rooms.length = 0;
});

test('GET /export/rooms returns only the header when there are no rooms', async () => {
  const res = await request(app)
    .get('/export/rooms')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe('id;name;capacity;floor;equipment');
});

test('GET /export/rooms returns one line per room', async () => {
  rooms.push({
    id: 1,
    name: 'Room A',
    capacity: 12,
    floor: 2,
    equipment: ['projector', 'whiteboard'],
  });

  const res = await request(app)
    .get('/export/rooms')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe(
    'id;name;capacity;floor;equipment\n1;Room A;12;2;projector,whiteboard',
  );
});
