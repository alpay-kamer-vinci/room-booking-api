import { expect, test } from '@jest/globals';
import { Booking, NewBookingDto } from '../src/models/booking.model';
import {
  toBooking,
  toBookingDto,
  toBookingDtos,
  toNewBooking,
} from '../src/mappers/booking.mapper';

const booking: Booking = {
  id: 1,
  roomId: 2,
  userId: 3,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

const newBookingDto: NewBookingDto = {
  roomId: 2,
  userId: 3,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

test('toBookingDto maps a booking to a DTO', () => {
  expect(toBookingDto(booking)).toEqual(booking);
});

test('toBookingDto returns a new object', () => {
  expect(toBookingDto(booking)).not.toBe(booking);
});

test('toBookingDtos maps every booking', () => {
  const other: Booking = { ...booking, id: 2 };

  expect(toBookingDtos([booking, other])).toEqual([booking, other]);
});

test('toBookingDtos returns an empty array when there are no bookings', () => {
  expect(toBookingDtos([])).toEqual([]);
});

test('toNewBooking maps a DTO to a new booking', () => {
  expect(toNewBooking(newBookingDto)).toEqual(newBookingDto);
});

test('toNewBooking keeps only the booking fields', () => {
  const dtoWithExtra = { ...newBookingDto, extra: 'ignored' };

  expect(toNewBooking(dtoWithExtra)).toEqual(newBookingDto);
});

test('toBooking adds the id to a new booking', () => {
  expect(toBooking(1, newBookingDto)).toEqual(booking);
});
