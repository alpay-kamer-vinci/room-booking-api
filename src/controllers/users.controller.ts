import { Router, Request, Response } from 'express';
import { users } from '../models/user.model';

export const usersController = Router();

usersController.get('/', (_request: Request, response: Response) => {
  response.status(200).json(users);
});


