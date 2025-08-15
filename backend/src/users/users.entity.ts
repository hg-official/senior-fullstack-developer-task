import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type UserStatus = 'Enabled' | 'Disabled' | 'Deleted';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  // Replaced single role with multiple roles
  @Column({ type: 'simple-json', nullable: false, default: '["User"]' })
  roles: string[];

  // Replaced boolean with enum-like text
  @Column({ type: 'text', default: 'Enabled' })
  status: UserStatus;
}
