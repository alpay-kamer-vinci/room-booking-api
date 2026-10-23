import express from 'express';
import { roomsController } from './controllers/rooms.controller';

export const app = express();

app.use(express.json());

app.use('/rooms', roomsController);
