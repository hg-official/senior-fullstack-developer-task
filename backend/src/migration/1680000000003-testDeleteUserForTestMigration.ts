import { MigrationInterface, QueryRunner } from "typeorm";
import { UserStatus } from "../enums/user-status.enum";

export class InsertNewUser1680000000003 implements MigrationInterface {
  name = "InsertNewUser1680000000003";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "users" ("username", "role", "status")
      VALUES (
        'deleted_user',
        '["User","Admin"]',
        '${UserStatus.Deleted}'
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM "users" WHERE "username" = 'deleted_user';
    `);
  }
}
