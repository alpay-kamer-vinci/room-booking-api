import { Router, Request, Response } from 'express';
import { bookings } from '../models/booking.model';
import { rooms } from '../models/rooms.model';
import { users } from '../models/user.model';
import { isNumber } from '../utils/common.utils';
import {
  generateNewIdBooking,
  hasOverlap,
  isNewBooking,
} from '../utils/bookings.utils';

export const bookingsController = Router();

bookingsController.get('/', (request: Request, response: Response) => {
  return response.status(200).json(bookings);
});

bookingsController.get('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Not a number' });
  }

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return response.status(404).json({ error: 'Booking not found' });
  }

  return response.status(200).json(booking);
});

bookingsController.post('/', (request: Request, response: Response) => {
  if (!isNewBooking(request.body)) {
    return response.status(400).json({ error: 'Invalid booking' });
  }

  const newBooking = request.body;

  if (!rooms.some((room) => room.id === newBooking.roomId)) {
    return response.status(404).json({ error: 'Room not found' });
  }

  if (!users.some((user) => user.id === newBooking.userId)) {
    return response.status(404).json({ error: 'User not found' });
  }

  if (hasOverlap(bookings, newBooking)) {
    return response.status(409).json({ error: 'Booking overlaps' });
  }

  const booking = { id: generateNewIdBooking(bookings), ...newBooking };
  bookings.push(booking);

  return response.status(201).json(booking);
});
