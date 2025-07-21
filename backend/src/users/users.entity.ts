import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserStatus } from './shared/enums';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ type: 'json', default: () => '["User"]' })
  roles: string[];

  @Column({
    type: 'text',
    default: UserStatus.Enabled,
  })
  status: UserStatus;
}
