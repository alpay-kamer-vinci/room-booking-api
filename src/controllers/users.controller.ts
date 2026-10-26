import { Router, Request, Response } from 'express';
import { User, users } from '../models/user.model';
import { generateNewIdUser, isNewUser } from '../utils/users.utils';

export const usersController = Router();

usersController.get('/', (_request: Request, response: Response) => {
  return response.status(200).json(users);
});

usersController.post('/', (request: Request, response: Response) => {
  if (!isNewUser(request.body)) {
    return response.status(400).json({ error: 'Invalid new user' });
  }

  const newUser: User = {
    id: generateNewIdUser(),
    name: request.body.name,
    email: request.body.email,
  };

  users.push(newUser);

  return response.status(201).json(newUser);
});
