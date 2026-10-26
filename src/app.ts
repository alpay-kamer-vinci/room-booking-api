import express from 'express';
import { roomsController } from './controllers/rooms.controller';
import { bookingsController } from './controllers/bookings.controller';

export const app = express();

app.use(express.json());

app.use('/rooms', roomsController);
app.use('/bookings', bookingsController);
