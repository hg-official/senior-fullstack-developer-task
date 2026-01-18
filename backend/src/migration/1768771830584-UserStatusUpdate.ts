import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserStatusUpdate1768771830584 implements MigrationInterface {
  name = 'UserStatusUpdate1768771830584';

  public async up(queryRunner: QueryRunner): Promise<void> {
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
        roles,
        CASE
          WHEN status = 1 THEN 'Enabled'
          ELSE 'Disabled'
        END AS status
      FROM users
    `);

    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_new RENAME TO users`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users_old (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        roles TEXT NOT NULL DEFAULT '["regular"]',
        status INTEGER NULL
      )
    `);

    await queryRunner.query(`
      INSERT INTO users_old (id, username, roles, status)
      SELECT
        id,
        username,
        roles,
        CASE
          WHEN status = 'Enabled' THEN 1
          ELSE 0
        END AS status
      FROM users
    `);

    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);
  }
}
