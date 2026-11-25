import request from 'supertest';
import { beforeEach, expect, test } from '@jest/globals';
import { app } from '../src/app';
import { Booking, bookings } from '../src/models/booking.model';
import { rooms } from '../src/models/room.model';
import { users } from '../src/models/user.model';

const firstBooking: Booking = {
  id: 1,
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

const secondBooking: Booking = {
  id: 2,
  roomId: 2,
  userId: 1,
  date: '2026-11-28',
  startTime: '14:00',
  endTime: '15:00',
};

const validBody = {
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

beforeEach(() => {
  bookings.length = 0;
  rooms.length = 0;
  users.length = 0;
  rooms.push({ id: 1 } as (typeof rooms)[number]);
  users.push({ id: 1 } as (typeof users)[number]);
});

test('GET /bookings returns an empty list when there are no bookings', async () => {
  const res = await request(app)
    .get('/bookings')
    .expect('Content-Type', /json/)
    .expect(200);
  expect(res.body).toEqual([]);
});

test('GET /bookings returns all bookings', async () => {
  bookings.push(firstBooking, secondBooking);

  const res = await request(app)
    .get('/bookings')
    .expect('Content-Type', /json/)
    .expect(200);
  expect(res.body).toEqual([firstBooking, secondBooking]);
});

test('GET /bookings/:id returns the booking', async () => {
  bookings.push(firstBooking, secondBooking);

  const res = await request(app)
    .get('/bookings/2')
    .expect('Content-Type', /json/)
    .expect(200);

  expect(res.body).toEqual(secondBooking);
});

test('GET /bookings/:id returns 404 when the booking does not exist', async () => {
  const res = await request(app)
    .get('/bookings/999')
    .expect('Content-Type', /json/)
    .expect(404);

  expect(res.body).toEqual({ error: 'Booking not found' });
});

test.each(['abc', 'x1'])(
  'GET /bookings/%s returns 400 for an invalid id',
  async (invalidId) => {
    const res = await request(app)
      .get(`/bookings/${invalidId}`)
      .expect('Content-Type', /json/)
      .expect(400);

    expect(res.body).toEqual({ error: 'Not a number' });
  },
);

test('POST /bookings creates a booking', async () => {
  const res = await request(app)
    .post('/bookings')
    .send(validBody)
    .expect('Content-Type', /json/)
    .expect(201);

  expect(res.body).toEqual({ id: 1, ...validBody });
  expect(bookings).toEqual([{ id: 1, ...validBody }]);
});

test('POST /bookings generates a new id', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .post('/bookings')
    .send({ ...validBody, startTime: '12:00', endTime: '13:00' })
    .expect(201);

  expect(res.body.id).toBe(2);
});

test.each([
  ['missing roomId', { ...validBody, roomId: undefined }],
  ['invalid date', { ...validBody, date: '27/11/2026' }],
  ['invalid time', { ...validBody, startTime: '25:00' }],
  ['start after end', { ...validBody, startTime: '12:00', endTime: '11:00' }],
  ['start equal end', { ...validBody, startTime: '10:00', endTime: '10:00' }],
])('POST /bookings returns 400 for %s', async (_name, body) => {
  const res = await request(app)
    .post('/bookings')
    .send(body)
    .expect('Content-Type', /json/)
    .expect(400);

  expect(res.body).toEqual({ error: 'Invalid booking' });
});

test('POST /bookings returns 404 when the room does not exist', async () => {
  const res = await request(app)
    .post('/bookings')
    .send({ ...validBody, roomId: 999 })
    .expect(404);

  expect(res.body).toEqual({ error: 'Room not found' });
});

test('POST /bookings returns 404 when the user does not exist', async () => {
  const res = await request(app)
    .post('/bookings')
    .send({ ...validBody, userId: 999 })
    .expect(404);

  expect(res.body).toEqual({ error: 'User not found' });
});

test('POST /bookings returns 409 when the booking overlaps', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .post('/bookings')
    .send({ ...validBody, startTime: '10:30', endTime: '11:30' })
    .expect(409);

  expect(res.body).toEqual({ error: 'Booking overlaps' });
});

test('POST /bookings accepts back-to-back bookings', async () => {
  bookings.push(firstBooking);

  await request(app)
    .post('/bookings')
    .send({ ...validBody, startTime: '11:00', endTime: '12:00' })
    .expect(201);
});

test('PUT /bookings/:id updates the booking', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, startTime: '12:00', endTime: '13:00' })
    .expect('Content-Type', /json/)
    .expect(200);

  expect(res.body).toEqual({
    id: 1,
    ...validBody,
    startTime: '12:00',
    endTime: '13:00',
  });
  expect(bookings).toEqual([res.body]);
});

test('PUT /bookings/:id can keep the same time slot', async () => {
  bookings.push(firstBooking);

  await request(app).put('/bookings/1').send(validBody).expect(200);
});

test('PUT /bookings/:id returns 400 for an invalid id', async () => {
  const res = await request(app)
    .put('/bookings/abc')
    .send(validBody)
    .expect('Content-Type', /json/)
    .expect(400);

  expect(res.body).toEqual({ error: 'Not a number' });
});

test('PUT /bookings/:id returns 400 for an invalid body', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, startTime: '12:00', endTime: '11:00' })
    .expect(400);

  expect(res.body).toEqual({ error: 'Invalid booking' });
});

test('PUT /bookings/:id returns 400 when the body id does not match', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, id: 2 })
    .expect(400);

  expect(res.body).toEqual({ error: 'Id mismatch' });
});

test('PUT /bookings/:id returns 404 when the booking does not exist', async () => {
  const res = await request(app)
    .put('/bookings/999')
    .send(validBody)
    .expect(404);

  expect(res.body).toEqual({ error: 'Booking not found' });
});

test('PUT /bookings/:id returns 404 when the room does not exist', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, roomId: 999 })
    .expect(404);

  expect(res.body).toEqual({ error: 'Room not found' });
});

test('PUT /bookings/:id returns 404 when the user does not exist', async () => {
  bookings.push(firstBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, userId: 999 })
    .expect(404);

  expect(res.body).toEqual({ error: 'User not found' });
});

test('PUT /bookings/:id returns 409 when it overlaps another booking', async () => {
  const otherBooking: Booking = {
    id: 2,
    roomId: 1,
    userId: 1,
    date: '2026-11-27',
    startTime: '12:00',
    endTime: '13:00',
  };
  bookings.push(firstBooking, otherBooking);

  const res = await request(app)
    .put('/bookings/1')
    .send({ ...validBody, startTime: '12:30', endTime: '13:30' })
    .expect(409);

  expect(res.body).toEqual({ error: 'Booking overlaps' });
});

test('DELETE /bookings/:id deletes the booking', async () => {
  bookings.push(firstBooking, secondBooking);

  await request(app).delete('/bookings/1').expect(204);

  expect(bookings).toEqual([secondBooking]);
});

test('DELETE /bookings/:id returns 404 when the booking does not exist', async () => {
  const res = await request(app)
    .delete('/bookings/999')
    .expect('Content-Type', /json/)
    .expect(404);

  expect(res.body).toEqual({ error: 'Booking not found' });
});

test.each(['abc', 'x1'])(
  'DELETE /bookings/%s returns 400 for an invalid id',
  async (invalidId) => {
    const res = await request(app)
      .delete(`/bookings/${invalidId}`)
      .expect('Content-Type', /json/)
      .expect(400);

    expect(res.body).toEqual({ error: 'Not a number' });
  },
);

test('DELETE /bookings/:id does not delete the other bookings', async () => {
  bookings.push(firstBooking, secondBooking);

  await request(app).delete('/bookings/2').expect(204);

  const res = await request(app).get('/bookings').expect(200);
  expect(res.body).toEqual([firstBooking]);
});

test('POST /bookings ignores unknown fields', async () => {
  const res = await request(app)
    .post('/bookings')
    .send({ ...validBody, extra: 'ignored' })
    .expect('Content-Type', /json/)
    .expect(201);

  expect(res.body).toEqual({ id: 1, ...validBody });
  expect(bookings).toEqual([{ id: 1, ...validBody }]);
});
