import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserRole {
  Admin = 'Admin',
  Editor = 'Editor',
  User = 'User',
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

  @Column({ type: 'simple-json', default: [UserRole.User] }) // Multi roles
  roles: UserRole[];

  @Column()
  status: UserStatus;
}
