import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserStatus {
  Enabled = 'Enabled',
  Disabled = 'Disabled',
  Deleted = 'Deleted',
}

export enum UserRoles {
  Admin = 'Admin',
  User = 'User',
  Editor = 'Editor',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column('simple-json') //TODO: use ['User'] as default
  roles: string[];

  @Column({ type: 'text' })
  status: UserStatus;
}
