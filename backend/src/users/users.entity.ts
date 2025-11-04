import { UserRoles, UserStatus } from 'src/enums';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column('simple-json', { default: `["${UserRoles.User}"]` })
  roles: UserRoles[];

  @Column()
  status: UserStatus;
}
