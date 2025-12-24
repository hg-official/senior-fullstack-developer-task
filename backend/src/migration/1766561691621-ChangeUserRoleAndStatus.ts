import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUserRoleAndStatus1766561691621 implements MigrationInterface {
  name = 'ChangeUserRoleAndStatus1766561691621';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        roles TEXT NOT NULL DEFAULT '["User"]',
        status TEXT NOT NULL DEFAULT 'ENABLED'
      )
    `);

    await queryRunner.query(`
      INSERT INTO users_new (id, username, roles, status)
      SELECT 
        id,
        username,
        json_array(role) as roles,
        CASE 
          WHEN status = 1 THEN 'ENABLED'
          WHEN status = 0 THEN 'DISABLED'
          ELSE 'ENABLED'
        END as status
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
      SELECT 
        id,
        username,
        json_extract(roles, '$[0]') as role,
        CASE 
          WHEN status = 'ENABLED' THEN 1
          WHEN status = 'DISABLED' THEN 0
          WHEN status = 'DELETED' THEN 0
          ELSE 1
        END as status
      FROM users
    `);

    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);
  }
}

