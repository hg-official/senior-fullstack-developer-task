import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeRoleToRoles1737849600000 implements MigrationInterface {
    name = 'ChangeRoleToRoles1737849600000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
      ALTER TABLE users ADD COLUMN roles TEXT NOT NULL DEFAULT '["User"]'
    `);
        await queryRunner.query(`
      UPDATE users SET roles = json_array(role) WHERE roles = '["User"]'
    `);
        await queryRunner.query(`
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        roles TEXT NOT NULL DEFAULT '["User"]',
        status INTEGER NULL
      )
    `);

        await queryRunner.query(`
      INSERT INTO users_new (id, username, roles, status)
      SELECT id, username, roles, status FROM users
    `);

        await queryRunner.query(`DROP TABLE users`);
        await queryRunner.query(`ALTER TABLE users_new RENAME TO users`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        role TEXT NOT NULL DEFAULT 'User',
        status INTEGER NULL
      )
    `);
        await queryRunner.query(`
      INSERT INTO users_new (id, username, role, status)
      SELECT id, username, json_extract(roles, '$[0]'), status FROM users
    `);

        await queryRunner.query(`DROP TABLE users`);
        await queryRunner.query(`ALTER TABLE users_new RENAME TO users`);
    }
}
