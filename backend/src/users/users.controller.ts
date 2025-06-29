import { Controller, NotFoundException, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserResponseDto } from './user-response.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/login/:username')
  async login(@Param('username') username: string): Promise<UserResponseDto> {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      throw new NotFoundException(`The user - ${username} - not found`);
    }

    return new UserResponseDto(user);
  }
}
