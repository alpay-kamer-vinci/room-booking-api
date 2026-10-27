import { Router, Request, Response } from 'express';
import { bookings } from '../models/booking.model';
import { rooms } from '../models/rooms.model';
import { User, users } from '../models/user.model';
import { generateNewIdUser, isNewUser, isUser } from '../utils/users.utils';
import { isNumber } from '../utils/common.utils';

export const usersController = Router();

usersController.get('/', (_request: Request, response: Response) => {
  return response.status(200).json(users);
});

usersController.get('/:id/bookings', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Not a number' });
  }

  const user = users.find((user) => user.id === id);

  if (user === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  const userBookings = bookings
    .filter((booking) => booking.userId === id)
    .map((booking) => ({
      id: booking.id,
      userId: booking.userId,
      room: rooms.find((room) => room.id === booking.roomId),
      date: booking.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
    }));

  return response.status(200).json(userBookings);
});

usersController.get('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Not a number' });
  }

  const user = users.find((user) => user.id === id);

  if (user === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  return response.status(200).json(user);
});

usersController.delete('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Not a number' });
  }

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return response.status(404).json({ error: 'User not found' });
  }

  const hasActiveOrFutureBooking = bookings.some(
    (booking) =>
      booking.userId === id &&
      new Date(`${booking.date}T${booking.endTime}:00`) > new Date(),
  );

  if (hasActiveOrFutureBooking) {
    return response.status(409).json({ error: 'User has existing bookings' });
  }

  for (let index = bookings.length - 1; index >= 0; index--) {
    if (bookings[index].userId === id) {
      bookings.splice(index, 1);
    }
  }

  users.splice(userIndex, 1);

  return response.sendStatus(204);
});

usersController.put('/:id', (request: Request, response: Response) => {
  const id = Number(request.params.id);
  const userModified = request.body;

  if (!isNumber(id)) {
    return response.status(400).json({ error: 'Not a number' });
  }

  if (!isUser(userModified)) {
    return response.status(400).json({ error: 'Invalid user' });
  }

  if (userModified.id !== id) {
    return response.status(400).json({ error: "Ids don't match" });
  }

  const user = users.find((user) => user.id === id);

  if (user === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  user.name = userModified.name;
  user.email = userModified.email;

  return response.status(200).json(user);
});

usersController.post('/', (request: Request, response: Response) => {
  if (!isNewUser(request.body)) {
    return response.status(400).json({ error: 'Invalid new user' });
  }

  if (users.some((user) => user.email === request.body.email)) {
    return response.status(409).json({ error: 'Email already exists' });
  }

  const newUser: User = {
    id: generateNewIdUser(),
    name: request.body.name,
    email: request.body.email,
  };

  users.push(newUser);

  return response.status(201).json(newUser);
});
