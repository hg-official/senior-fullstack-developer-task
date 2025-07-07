import { Controller, Post, Param, HttpCode, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { AuthGuard } from '../guards/auth.guard';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user?: User;
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/login/:username')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  async login(@Param('username') username: string, @Req() request: RequestWithUser): Promise<User> {
    // AuthGuard already handled authorization checks and attached user to request
    return request.user!;
  }
}
