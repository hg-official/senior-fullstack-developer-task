import { UserStatus } from 'src/enums';
import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeStatusType1762267825532 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(
        `ALTER TABLE users ADD COLUMN status_new TEXT DEFAULT '${UserStatus.Enabled}'`,
      );

      await queryRunner.query(`UPDATE users SET status_new = CASE
                WHEN status = 1 THEN '${UserStatus.Enabled}'
                WHEN status = 0 THEN '${UserStatus.Deleted}'
                ELSE '${UserStatus.Disabled}'
                END`);

      await queryRunner.query(`ALTER TABLE users DROP COLUMN status`);
      await queryRunner.query(
        `ALTER TABLE users RENAME COLUMN status_new TO status`,
      );
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(
        `ALTER TABLE users ADD COLUMN status_int INTEGER DEFAULT 1`,
      );

      await queryRunner.query(`UPDATE users SET status_int = CASE
              WHEN status = 'Enabled' THEN 1
              WHEN status = 'Disabled' THEN 0
              WHEN status = 'Deleted' THEN 0
              ELSE 1
              END`);

      await queryRunner.query(`ALTER TABLE users DROP COLUMN status`);

      await queryRunner.query(
        `ALTER TABLE users RENAME COLUMN status_int TO status`,
      );
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
