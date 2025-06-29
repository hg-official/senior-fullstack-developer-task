import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserRole } from '../enums/roles.enum';
import { UserStatus } from '../enums/status.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ type: 'simple-json', default: '["user"]' })
  roles: UserRole[];

  @Column({ type: 'text', default: UserStatus.Enabled })
  status: UserStatus;
}
