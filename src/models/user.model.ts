export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UserDBO {
  id: number;
  name: string;
  email: string;
}

export interface UserDTO {
  id: number;
  name: string;
  email: string;
}

export const users: UserDBO[] = [
  {
    id: 1,
    name: 'Alpay Kamer',
    email: 'alpay.kamer@example.com',
  },
  {
    id: 2,
    name: 'Mestanov Berke',
    email: 'mestanov.berke@example.com',
  },
  {
    id: 3,
    name: 'Musugi Derrick',
    email: 'musugi.derrick@example.com',
  },
  {
    id: 4,
    name: 'Lucas Petit',
    email: 'lucas.petit@example.com',
  },
  {
    id: 5,
    name: 'Emma Leroy',
    email: 'emma.leroy@example.com',
  },
  {
    id: 6,
    name: 'Hugo Moreau',
    email: 'hugo.moreau@example.com',
  },
  {
    id: 7,
    name: 'Camille Roux',
    email: 'camille.roux@example.com',
  },
];
