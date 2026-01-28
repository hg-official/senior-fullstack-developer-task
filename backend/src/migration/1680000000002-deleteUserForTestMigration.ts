import { MigrationInterface, QueryRunner } from "typeorm";
import { UserStatus } from "../enums/user-status.enum";

export class InsertNewUser1680000000002 implements MigrationInterface {
  name = "InsertNewUser1680000000002";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "users" ("username", "role", "status")
      VALUES (
        'test_user',
        '["User","Admin"]',
        '${UserStatus.Enabled}'
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM "users" WHERE "username" = 'test_user';
    `);
  }
}
