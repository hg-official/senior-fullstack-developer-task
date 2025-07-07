import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { UserRole, UserStatus } from '../common/enums/user.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ username });
  }

  hasRole(user: User, requiredRole: UserRole): boolean {
    return user.roles.includes(requiredRole);
  }

  hasAnyRole(user: User, requiredRoles: UserRole[]): boolean {
    return requiredRoles.some(role => user.roles.includes(role));
  }

  isEnabled(user: User): boolean {
    return user.status === UserStatus.ENABLED;
  }

  isDeleted(user: User): boolean {
    return user.status === UserStatus.DELETED;
  }

  isDisabled(user: User): boolean {
    return user.status === UserStatus.DISABLED;
  }
}
