import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserStatus } from './user-status.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({
    type: 'text',
    default: '["User"]',
    transformer: {
      to: (value: string[]) => JSON.stringify(value),
      from: (value: string) => {
        try {
          return JSON.parse(value);
        } catch {
          return ['User'];
        }
      },
    },
  })
  roles: string[];

  @Column({ type: 'text', default: UserStatus.ENABLED })
  status: UserStatus;
}
