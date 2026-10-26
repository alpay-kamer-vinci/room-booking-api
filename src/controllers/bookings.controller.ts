import { Router, Request, Response } from 'express';
import { bookings } from '../models/booking.model';
import { isNumber } from '../utils/common.utils';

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
