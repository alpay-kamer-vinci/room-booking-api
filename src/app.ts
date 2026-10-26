import express from 'express';
import { roomsController } from './controllers/rooms.controller';
import { usersController } from './controllers/users.controller';

export const app = express();

app.use(express.json());

app.use('/rooms', roomsController);
app.use('/users', usersController);
