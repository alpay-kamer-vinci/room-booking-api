import { expect, test } from '@jest/globals';
import { Booking } from '../src/models/booking.model';
import { getBookingIds } from '../src/utils/bookings.utils';
 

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