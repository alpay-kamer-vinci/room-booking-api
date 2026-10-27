export interface Room {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface NewRoom {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export const rooms: Room[] = [];
