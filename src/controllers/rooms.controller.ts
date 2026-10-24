import { Router, Request, Response } from 'express';
import { Room, rooms } from '../models/rooms.model';
import { generateNewIdRoom, isNewRoom } from '../utils/rooms.utils';
import { isNumber, isString } from '../utils/common.utils';

export const roomsController = Router();

roomsController.get('/', (request: Request, response: Response) => {
  const { minCapacity, equipment, floor, name } = request.query;
  const results: Room[] = [];

  for (const room of rooms) {
    if (minCapacity !== undefined && Number(minCapacity) > room.capacity)
      continue;

    if (isString(equipment) && !room.equipment.includes(equipment)) continue;

    if (floor !== undefined && Number(floor) !== room.floor) continue;

    if (isString(name) && !room.name.toLowerCase().includes(name.toLowerCase()))
      continue;

    results.push(room);
  }

  return response.status(200).json(results);
});

roomsController.get('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id))
    return response.status(400).json({ error: 'Not a number' });

  const room: Room | undefined = rooms.find((room) => room.id === id);

  if (room === undefined)
    return response.status(404).json({ error: 'Room not found' });

  return response.status(200).json(room);
});

roomsController.delete('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id))
    return response.status(400).json({ error: 'Not a number' });

  const roomIndex: number = rooms.findIndex((room) => room.id === id);

  if (roomIndex === -1)
    return response.status(404).json({ error: 'Room not found' });

  rooms.splice(roomIndex, 1);

  return response.sendStatus(204);
});

roomsController.post('/', (request: Request, response: Response) => {
  const newRoom = request.body;

  if (!isNewRoom(newRoom))
    return response.status(400).json({ error: 'Invalid new Room' });

  const room: Room = {
    id: generateNewIdRoom(),
    name: newRoom.name,
    capacity: newRoom.capacity,
    floor: newRoom.floor,
    equipment: newRoom.equipment,
  };

  rooms.push(room);

  return response.status(201).json(room);
});
