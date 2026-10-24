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

export const rooms: Room[] = [
  {
    id: 1,
    name: 'Room A',
    capacity: 12,
    floor: 2,
    equipment: ['projector', 'whiteboard'],
  },
  {
    id: 2,
    name: 'Meeting Room B',
    capacity: 6,
    floor: 1,
    equipment: ['whiteboard'],
  },
  {
    id: 3,
    name: 'Conference Hall',
    capacity: 40,
    floor: 0,
    equipment: ['projector', 'microphone', 'screen'],
  },
];
