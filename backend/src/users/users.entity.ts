import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserRole } from './types/user-role';
import { UserStatus } from './types/user-status';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({type: 'json',default: [UserRole.Regular]})
  roles: UserRole[];

  @Column({type:'varchar',enum:UserStatus, default: UserStatus.Enabled})
  status: UserStatus;
}