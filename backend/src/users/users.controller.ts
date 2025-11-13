import { Controller, NotFoundException, UnauthorizedException, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { User, UserStatus, UserRoles } from './users.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/login/:username')
  async login(@Param('username') username: string): Promise<User> {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      throw new NotFoundException(`The user - ${username} - not found`);
    }

    if (user.status !== UserStatus.Enabled) {   
      throw new UnauthorizedException(`The user - ${username} - is unauthorized`);
    }
    
    return user;
  }
}
