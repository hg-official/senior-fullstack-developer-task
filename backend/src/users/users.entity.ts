import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { UserStatus } from '@/users/user-status.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ type: 'text', default: '["regular"]' })
  roles: string;

  @Column({ type: 'text', default: UserStatus.Enabled })
  status: UserStatus;

  getRolesArray(): string[] {
    try {
      return JSON.parse(this.roles) as string[];
    } catch {
      return [];
    }
  }

  setRolesArray(roles: string[]): void {
    this.roles = JSON.stringify(roles);
  }

  hasRole(role: string): boolean {
    return this.getRolesArray().includes(role);
  }
}
