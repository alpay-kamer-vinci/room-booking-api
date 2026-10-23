import { Router, Request, Response } from 'express';
import { Room, rooms } from '../models/rooms.model';
import { isString } from '../utils/rooms.utils';

export const roomsController = Router();

roomsController.get('/', (request: Request, response: Response) => {
  const { minCapacity, equipment, floor, name } = request.query;
  const results: Room[] = [];

  for (const room of rooms) {
    if (minCapacity !== undefined && Number(minCapacity) > room.capacity)
      continue;

    if (equipment !== undefined) {
      if (!room.equipment.some((equi) => equi === equipment)) continue;
    }

    if (floor !== undefined && Number(floor) !== room.floor) continue;

    if (
      name !== undefined &&
      isString(name) &&
      !room.name.toLowerCase().includes(name.toLowerCase())
    )
      continue;

    results.push(room);
  }

  response.status(200).json(results);
});
