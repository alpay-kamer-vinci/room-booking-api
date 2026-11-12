import { Router, Request, Response } from 'express';
import { rooms } from '../models/room.model';
import { convertToCsv } from '../utils/csv.utils';

export const exportController = Router();

exportController.get('/rooms', (request: Request, response: Response) => {
  const csv: string = convertToCsv(rooms, [
    'id',
    'name',
    'capacity',
    'floor',
    'equipment',
  ]);

  return response.status(200).type('text/csv').send(csv);
});
