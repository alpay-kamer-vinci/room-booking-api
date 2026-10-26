import { Router, Request, Response } from 'express';
import { bookings } from '../models/booking.model';

export const bookingsController = Router();

bookingsController.get('/', (request: Request, response: Response) => {
  return response.status(200).json(bookings);
});
