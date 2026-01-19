import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserRolesAndStatus1737283200000 implements MigrationInterface {
  name = 'UpdateUserRolesAndStatus1737283200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
        CREATE TABLE users_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          roles TEXT NOT NULL DEFAULT '["regular"]',
          status TEXT NOT NULL DEFAULT 'Enabled'
        )
      `);

      await queryRunner.query(`
        INSERT INTO users_new (id, username, roles, status)
        SELECT
          id,
          username,
          CASE
            WHEN role = 'Admin' THEN '["admin"]'
            WHEN role = 'Editor' THEN '["editor"]'
            WHEN role = 'User' THEN '["regular"]'
            ELSE '["regular"]'
          END,
          CASE
            WHEN status = 1 THEN 'Enabled'
            WHEN status = 0 THEN 'Disabled'
            ELSE 'Enabled'
          END
        FROM users
      `);

      await queryRunner.query(`DROP TABLE users`);

      await queryRunner.query(`ALTER TABLE users_new RENAME TO users`);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
        CREATE TABLE users_old (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          role TEXT NOT NULL DEFAULT 'User',
          status INTEGER NULL
        )
      `);

      await queryRunner.query(`
        INSERT INTO users_old (id, username, role, status)
        SELECT
          id,
          username,
          CASE
            WHEN roles LIKE '%"admin"%' THEN 'Admin'
            WHEN roles LIKE '%"editor"%' THEN 'Editor'
            ELSE 'User'
          END,
          CASE
            WHEN status = 'Enabled' THEN 1
            WHEN status = 'Disabled' THEN 0
            ELSE 1
          END
        FROM users
      `);

      await queryRunner.query(`DROP TABLE users`);

      await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
