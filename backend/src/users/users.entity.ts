import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserRole {
  User = 'User',
  Editor = 'Editor',
  Admin = 'Admin',
}

export enum UserStatus {
  Enabled = 'Enabled',
  Disabled = 'Disabled',
  Deleted = 'Deleted',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column('simple-json', { default: '["User"]' })
  roles: UserRole[];

  @Column({ type: 'text', default: UserStatus.Enabled })
  status: UserStatus;
}
