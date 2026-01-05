import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
export enum UserStatus {
    Enabled = 'enabled',
    Disabled = 'disabled',
    Deleted = 'deleted',
}
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({type:'json', array: true }) // ✅ Multiple roles
  roles: string[];
  
@Column({
        type: 'simple-enum',
        enum: UserStatus,
        default: UserStatus.Enabled,
    })
  status: UserStatus;
}
