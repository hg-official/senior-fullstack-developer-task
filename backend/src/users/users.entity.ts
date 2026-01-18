import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserStatus } from './users.types';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({
    type: 'text',
    transformer: {
      to: (value: string[]) => JSON.stringify(value),
      from: (value: string): string[] => {
        const parsed: unknown = JSON.parse(value);
        return Array.isArray(parsed) &&
          parsed.every((val) => typeof val === 'string')
          ? parsed
          : ['regular'];
      },
    },
    default: '["regular"]',
  })
  roles: string[];

  @Column({
    type: 'text',
    default: UserStatus.Enabled,
  })
  status: UserStatus;
}
