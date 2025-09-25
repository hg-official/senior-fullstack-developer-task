import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type UserRole = 'regular' | 'editor' | 'admin';
export type UserStatus = 'Enabled' | 'Disabled' | 'Deleted';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  // @Column({ default: 'User' }) // ❌ Single role only
  // role: string;
  @Column({ type: 'simple-json', default: '["regular"]' })
  roles: UserRole[];

  // @Column()
  // status: boolean;
  @Column({
    type: 'text',
    default: 'Enabled',
  })
  status: UserStatus;
}
