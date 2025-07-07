import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserRole, UserStatus } from '../common/enums/user.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column('json', { default: [UserRole.REGULAR] })
  roles: string[];

  @Column({
    type: 'varchar',
    enum: UserStatus,
    default: UserStatus.ENABLED
  })
  status: UserStatus;
}
