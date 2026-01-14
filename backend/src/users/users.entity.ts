import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserRoles {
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

  @Column({ type: 'json' }) // Multiple roles
  roles: UserRoles[];

  @Column()
  status: UserStatus;
}
