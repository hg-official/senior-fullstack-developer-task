import { AppController } from './app.controller';
import { Request } from 'express';
import { UserStatus } from './users/user-status.enum';
import { User } from './users/users.entity';

describe('AppController', () => {
  describe('root', () => {
    it('should return user payload', () => {
      const appController = new AppController();
      const user = new User();
      user.id = 1;
      user.username = 'alice';
      user.status = UserStatus.Enabled;
      user.setRolesArray(['admin']);

      const request = { user } as Request & { user: User };
      const response = appController.getHello(request);

      expect(response).toEqual({
        id: 1,
        username: 'alice',
        roles: ['admin'],
        status: UserStatus.Enabled,
      });
    });
  });
});
