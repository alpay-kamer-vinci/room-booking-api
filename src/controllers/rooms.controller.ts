import { Router, Request, Response } from 'express';
import { NewRoom, Room, RoomDTO, rooms } from '../models/room.model';
import {
  generateNewIdRoom,
  isNewRoomDTO,
  isRoomDTO,
} from '../utils/rooms.utils';
import { isNumber, isString } from '../utils/common.utils';
import { getBookingsRoomIds } from '../utils/bookings.utils';
import { bookings } from '../models/booking.model';
import { RoomMapper } from '../mappers/room.mapper';

export const roomsController = Router();

roomsController.get('/', (request: Request, response: Response) => {
  const { name, minCapacity, floor, equipment } = request.query;
  const roomsDTOFiltered: RoomDTO[] = [];

  for (const room of rooms) {
    if (minCapacity !== undefined && Number(minCapacity) > room.capacity) {
      continue;
    }

    if (isString(equipment) && !room.equipment.includes(equipment)) {
      continue;
    }

    if (floor !== undefined && Number(floor) !== room.floor) {
      continue;
    }

    const roomNameLowerCase: string = room.name.toLowerCase();

    if (isString(name) && !roomNameLowerCase.includes(name.toLowerCase())) {
      continue;
    }

    roomsDTOFiltered.push(RoomMapper.toRoomDTO(room));
  }

  return response.status(200).json(roomsDTOFiltered);
});

roomsController.get('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Invalid room id' });
  }

  const room: Room | undefined = rooms.find((room) => room.id === id);

  if (room === undefined) {
    return response.status(404).json({ error: 'Room not found' });
  }

  return response.status(200).json(RoomMapper.toRoomDTO(room));
});

roomsController.post('/', (request: Request, response: Response) => {
  const newRoomDTO = request.body;

  if (!isNewRoomDTO(newRoomDTO)) {
    return response.status(400).json({ error: 'Invalid new room data' });
  }

  const newRoom: NewRoom = RoomMapper.toNewRoom(newRoomDTO);

  const room: Room = {
    id: generateNewIdRoom(),
    name: newRoom.name,
    capacity: newRoom.capacity,
    floor: newRoom.floor,
    equipment: newRoom.equipment,
  };

  rooms.push(room);

  return response.status(201).json(RoomMapper.toRoomDTO(room));
});

roomsController.put('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);
  const roomDTOModified = request.body;

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Invalid room id' });
  }

  if (!isRoomDTO(roomDTOModified)) {
    return response.status(400).json({ error: 'Invalid room data' });
  }

  if (roomDTOModified.id !== id) {
    return response.status(400).json({ error: "Ids don't match" });
  }

  const room: Room | undefined = rooms.find((room) => room.id === id);

  if (room === undefined) {
    return response.status(404).json({ error: 'Room not found' });
  }

  const roomModified: Room = RoomMapper.toRoom(roomDTOModified);

  room.name = roomModified.name;
  room.capacity = roomModified.capacity;
  room.floor = roomModified.floor;
  room.equipment = roomModified.equipment;

  return response.status(200).json(RoomMapper.toRoomDTO(room));
});

roomsController.delete('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Invalid room id' });
  }

  const roomIndex: number = rooms.findIndex((room) => room.id === id);

  if (roomIndex === -1) {
    return response.status(404).json({ error: 'Room not found' });
  }

  if (getBookingsRoomIds(bookings).includes(id)) {
    return response
      .status(409)
      .json({ error: 'Cannot delete a room with bookings' });
  }

  rooms.splice(roomIndex, 1);

  return response.sendStatus(204);
});

//add route test
