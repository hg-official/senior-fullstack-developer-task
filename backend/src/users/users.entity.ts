import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserStatus } from "../enums/user-status.enum"

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  // Multiple roles per user, stored as JSON.
  @Column({ type: "simple-json", nullable: false, default: '["User"]' })
  role: string[];

  // Changed to handle status enum
  @Column({
    type: "simple-enum",
    enum: UserStatus,
    default: UserStatus.Enabled
  })
  status: UserStatus;
}
