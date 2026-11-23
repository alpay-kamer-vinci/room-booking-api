export interface NewRoom {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface NewRoomDTO {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface Room extends NewRoom {
  id: number;
}

export interface RoomDTO extends NewRoomDTO {
  id: number;
}

export const rooms: Room[] = [];
