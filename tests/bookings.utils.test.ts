import { expect, test } from '@jest/globals';
import { Booking } from '../src/models/booking.model';
import {
  generateNewIdBooking,
  getBookingIds,
  getBookingsRoomIds,
  hasOverlap,
  isNewBooking,
  roomHasBookings,
} from '../src/utils/bookings.utils';

const firstBooking: Booking = {
  id: 1,
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

const secondBooking: Booking = {
  id: 5,
  roomId: 2,
  userId: 1,
  date: '2026-11-28',
  startTime: '14:00',
  endTime: '15:00',
};

test('getBookingIds returns an empty array when there are no bookings', () => {
  expect(getBookingIds([])).toEqual([]);
});

test('getBookingIds returns the ids of all bookings', () => {
  expect(getBookingIds([firstBooking, secondBooking])).toEqual([1, 5]);
});

test('getBookingsRoomIds returns an empty array when there are no bookings', () => {
  expect(getBookingsRoomIds([])).toEqual([]);
});

test('getBookingsRoomIds returns the room ids of the bookings', () => {
  expect(getBookingsRoomIds([firstBooking, secondBooking])).toEqual([1, 2]);
});

test('getBookingsRoomIds returns each room id only once', () => {
  const sameRoomBooking: Booking = { ...secondBooking, id: 6, roomId: 1 };

  expect(
    getBookingsRoomIds([firstBooking, sameRoomBooking, secondBooking]),
  ).toEqual([1, 2]);
});

test('roomHasBookings returns true when the room has a booking', () => {
  expect(roomHasBookings([firstBooking, secondBooking], 2)).toBe(true);
});

test('roomHasBookings returns false when the room has no booking', () => {
  expect(roomHasBookings([firstBooking, secondBooking], 3)).toBe(false);
});

test('generateNewIdBooking returns 1 when there are no bookings', () => {
  expect(generateNewIdBooking([])).toBe(1);
});

test('generateNewIdBooking returns the highest id plus one', () => {
  expect(generateNewIdBooking([firstBooking, secondBooking])).toBe(6);
});

test('isNewBooking accepts a valid body', () => {
  expect(isNewBooking({ ...firstBooking, id: undefined })).toBe(true);
});

test.each([
  ['not an object', null],
  ['missing fields', { roomId: 1 }],
  ['invalid date', { ...firstBooking, date: '27/11/2026' }],
  ['invalid time', { ...firstBooking, startTime: '25:00' }],
  ['start after end', { ...firstBooking, startTime: '12:00' }],
])('isNewBooking rejects %s', (_name, body) => {
  expect(isNewBooking(body)).toBe(false);
});

test('hasOverlap detects a partial overlap', () => {
  expect(
    hasOverlap([firstBooking], {
      ...firstBooking,
      startTime: '10:30',
      endTime: '11:30',
    }),
  ).toBe(true);
});

test('hasOverlap allows touching slots', () => {
  expect(
    hasOverlap([firstBooking], {
      ...firstBooking,
      startTime: '11:00',
      endTime: '12:00',
    }),
  ).toBe(false);
});

test('hasOverlap ignores another room', () => {
  expect(hasOverlap([firstBooking], { ...firstBooking, roomId: 2 })).toBe(
    false,
  );
});

test('hasOverlap ignores the booking with ignoreId', () => {
  expect(hasOverlap([firstBooking], firstBooking, 1)).toBe(false);
});
