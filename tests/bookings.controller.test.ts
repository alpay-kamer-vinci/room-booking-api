import request from 'supertest';
import { beforeEach, expect, test } from '@jest/globals';
import { app } from '../src/app';
import { Booking, bookings } from '../src/models/booking.model';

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

beforeEach(() => {
  bookings.length = 0;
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
