import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { Request } from 'express';
import { User } from '../users/users.entity';

interface RequestWithUser extends Request {
  user?: User;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly usersService: UsersService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const username = request.params.username || request.body?.username;

    if (!username) {
      throw new UnauthorizedException('Username is required');
    }

    const user = await this.usersService.findByUsername(username);
    
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (this.usersService.isDeleted(user)) {
      throw new UnauthorizedException('User account has been deleted');
    }

    if (this.usersService.isDisabled(user)) {
      throw new UnauthorizedException('User account is disabled');
    }

    // Attach user to request for use in controllers
    request.user = user;
    return true;
  }
}
