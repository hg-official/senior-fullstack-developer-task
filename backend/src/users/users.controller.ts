import { Controller, NotFoundException, Param, Post, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '@/users/users.service';
import { UserStatus } from '@/users/user-status.enum';

interface UserResponse {
  id: number;
  username: string;
  roles: string[];
  status: UserStatus;
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/login/:username')
  async login(@Param('username') username: string): Promise<UserResponse> {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      throw new NotFoundException(`The user - ${username} - not found`);
    }

    if (user.status === UserStatus.Deleted) {
      throw new UnauthorizedException('User account has been deleted');
    }

    return {
      id: user.id,
      username: user.username,
      roles: user.getRolesArray(),
      status: user.status,
    };
  }
}
