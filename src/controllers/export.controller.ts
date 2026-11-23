import { Router, Request, Response } from 'express';
import { rooms } from '../models/room.model';
import { users } from '../models/user.model';
import { convertToCsv } from '../utils/csv.utils';
import {
  ROOM_CSV_COLUMNS,
  USER_CSV_COLUMNS,
  toRoomCsvDto,
  toUserCsvDto,
} from '../utils/csv.mappers';

export const exportController = Router();

exportController.get('/rooms', (request: Request, response: Response) => {
  const csv: string = convertToCsv(rooms.map(toRoomCsvDto), ROOM_CSV_COLUMNS);

  return response.status(200).type('text/csv').send(csv);
});

exportController.get('/users', (request: Request, response: Response) => {
  const csv: string = convertToCsv(users.map(toUserCsvDto), USER_CSV_COLUMNS);

  return response.status(200).type('text/csv').send(csv);
});
