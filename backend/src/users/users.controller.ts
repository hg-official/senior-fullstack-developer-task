import { Controller, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/login/:username')
  login(@Param('username') username: string): Promise<User> {
    return this.usersService.login(username);
  }
}
