export interface RoomCsvDto {
  id: string;
  name: string;
  capacity: string;
  floor: string;
  equipment: string;
}

export interface UserCsvDto {
  id: string;
  name: string;
  email: string;
}

export interface BookingCsvDto {
  id: string;
  roomId: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
}
