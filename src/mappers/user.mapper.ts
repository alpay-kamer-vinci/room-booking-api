import { NewUser, NewUserDTO, User, UserDTO } from '../models/user.model';

export class UserMapper {
  public static toDto(user: User): UserDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  public static fromDto(dto: UserDTO): User {
    return {
      id: dto.id,
      name: dto.name,
      email: dto.email,
    };
  }

  public static fromNewDto(dto: NewUserDTO): NewUser {
    return {
      name: dto.name,
      email: dto.email,
    };
  }
}
