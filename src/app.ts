import express from 'express';
import { roomsController } from './controllers/rooms.controller';
import { bookingsController } from './controllers/bookings.controller';
import { usersController } from './controllers/users.controller';
import { exportController } from './controllers/export.controller';

export const app = express();

app.use(express.json());

app.use('/rooms', roomsController);
app.use('/bookings', bookingsController);
app.use('/users', usersController);
app.use('/export', exportController);
