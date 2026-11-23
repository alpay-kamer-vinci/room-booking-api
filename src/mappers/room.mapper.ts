import { NewRoom, NewRoomDTO, Room, RoomDTO } from '../models/room.model';

export class RoomMapper {
  public static toRoom(roomDTO: RoomDTO): Room {
    return {
      id: roomDTO.id,
      name: roomDTO.name,
      capacity: roomDTO.capacity,
      floor: roomDTO.floor,
      equipment: roomDTO.equipment,
    };
  }

  public static toNewRoom(newRoomDTO: NewRoomDTO): NewRoom {
    return {
      name: newRoomDTO.name,
      capacity: newRoomDTO.capacity,
      floor: newRoomDTO.floor,
      equipment: newRoomDTO.equipment,
    };
  }

  public static toRoomDTO(room: Room): RoomDTO {
    return {
      id: room.id,
      name: room.name,
      capacity: room.capacity,
      floor: room.floor,
      equipment: room.equipment,
    };
  }
}
