import request from 'supertest';
import { beforeEach, expect, test } from '@jest/globals';
import { app } from '../src/app';
import { rooms } from '../src/models/room.model';
import { users } from '../src/models/user.model';
import { bookings } from '../src/models/booking.model';

beforeEach(() => {
  rooms.length = 0;
  users.length = 0;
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

test('GET /export/users returns only the header when there are no users', async () => {
  const res = await request(app)
    .get('/export/users')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe('id;name;email');
});

test('GET /export/users returns one line per user', async () => {
  users.push({ id: 1, name: 'Alice', email: 'alice@example.com' });

  const res = await request(app)
    .get('/export/users')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe('id;name;email\n1;Alice;alice@example.com');
});

test('GET /export/bookings returns only the header when there are no bookings', async () => {
  const res = await request(app)
    .get('/export/bookings')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe('id;roomId;userId;date;startTime;endTime');
});

test('GET /export/bookings returns one line per booking', async () => {
  bookings.push({
    id: 1,
    roomId: 1,
    userId: 1,
    date: '2026-11-27',
    startTime: '10:00',
    endTime: '11:00',
  });

  const res = await request(app)
    .get('/export/bookings')
    .expect('Content-Type', /csv/)
    .expect(200);

  expect(res.text).toBe(
    'id;roomId;userId;date;startTime;endTime\n1;1;1;2026-11-27;10:00;11:00',
  );
});
