import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserRolesUpdate1768760873534 implements MigrationInterface {
  name = 'UserRolesUpdate1768760873534';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        roles TEXT NOT NULL DEFAULT '["regular"]',
        status INTEGER NULL
      )
    `);

    await queryRunner.query(`
      INSERT INTO users_new (id, username, roles, status)
      SELECT id, username,
        CASE role
          WHEN 'Admin' THEN '["admin"]'
          WHEN 'Editor' THEN '["editor"]'
          ELSE '["regular"]'
        END AS roles,
        status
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
        role TEXT NOT NULL DEFAULT 'User',
        status INTEGER NULL
      )
    `);

    await queryRunner.query(`
      INSERT INTO users_old (id, username, role, status)
      SELECT id, username,
        CASE
          WHEN roles LIKE '%"admin"%' THEN 'Admin'
          WHEN roles LIKE '%"editor"%' THEN 'Editor'
          ELSE 'User'
        END AS role,
        status
      FROM users
    `);

    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);
  }
}
