import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserRoleToRoles1680000000001 implements MigrationInterface {
  name = 'UpdateUserRoleToRoles1680000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "users_temp"
            (
                id       INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                roles    TEXT NOT NULL DEFAULT '["user"]',
                status   TEXT NOT NULL DEFAULT 'Enabled'
            )
        `);
    await queryRunner.query(`
            INSERT INTO users_temp (id, username, roles, status)
            SELECT id,
                   username,
                   json('["' || LOWER(role) || '"]'),
                   CASE WHEN status = 1 THEN 'Enabled' ELSE 'Disabled' END
            FROM users
        `);
    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_temp RENAME TO users`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "users_old"
            (
                id       INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                role     TEXT NOT NULL DEFAULT 'User',
                status   INTEGER NULL
            )
        `);
    await queryRunner.query(`
            INSERT INTO users_old (id, username, role, status)
            SELECT id,
                   username,
                   json_extract(roles, '$[0]'),
                   CASE WHEN status = 'Enabled' THEN 1 ELSE 0 END
            FROM users
        `);
    await queryRunner.query(`DROP TABLE users`);
    await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);
  }
}
