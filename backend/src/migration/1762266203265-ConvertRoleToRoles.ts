import { MigrationInterface, QueryRunner } from 'typeorm';

export class ConvertRoleToRoles1762266203265 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(
        `ALTER TABLE users ADD COLUMN roles TEXT DEFAULT '["User"]'`,
      );
      await queryRunner.query(
        `UPDATE users SET roles = '["' || role || '"]' WHERE role IS NOT NULL`,
      );
      await queryRunner.query(`ALTER TABLE users DROP COLUMN role`);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(
        `ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'User'`,
      );

      await queryRunner.query(
        `UPDATE users SET role = json_extract(roles, '$[0]') WHERE roles IS NOT NULL`,
      );

      await queryRunner.query(`ALTER TABLE users DROP COLUMN roles`);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
