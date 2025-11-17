import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum Statuses {
  Enabled,
  Disabled,
  Deleted,
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ default: 'User' })
  roles: JSON;

  @Column()
  status: Statuses;
}
