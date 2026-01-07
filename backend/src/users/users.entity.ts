import { roles } from 'src/constants/user-roles';
import { status } from 'src/constants/user-status';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ default: JSON.stringify([roles.USER]) })
  roles: string; //JSON array

  @Column()
  status: status;
}
