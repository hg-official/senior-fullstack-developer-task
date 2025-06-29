import { User } from './users.entity';

export class UserResponseDto {
  id: number;
  username: string;
  roles: string[];
  status: string;

  constructor(user: User) {
    this.id = user.id;
    this.username = user.username;
    this.roles = user.roles;
    this.status = user.status;
  }
} 