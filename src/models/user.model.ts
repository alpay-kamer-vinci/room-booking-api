export interface NewUserDTO {
  name: string;
  email: string;
}

export interface UserDTO extends NewUserDTO {
  id: number;
}

export type NewUser = NewUserDTO;

export interface User extends NewUser {
  id: number;
}

export const users: User[] = [];
