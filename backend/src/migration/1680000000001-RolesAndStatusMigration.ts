import { UserStatus } from "src/enums/user-status.enum";
import { MigrationInterface, QueryRunner } from "typeorm";

export class RolesAndStatusMigration1680000000001 implements MigrationInterface {
  name = "RolesAndStatusMigration1680000000001";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "temporary_users" (
        "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
        "username" varchar NOT NULL,
        "role" text NOT NULL DEFAULT '["User"]',
        "status" text NOT NULL DEFAULT '${UserStatus.Enabled}'
        CONSTRAINT "UQ_username" UNIQUE ("username")
      );
    `);

    await queryRunner.query(`
      INSERT INTO "temporary_users" ("id", "username", "role", "status")
      SELECT
        "id",
        "username",
        '["' || "role" || '"]',
        CASE
          WHEN "status" = 1 THEN '${UserStatus.Enabled}'
          ELSE '${UserStatus.Disabled}'
        END
      FROM "users";
    `);

    await queryRunner.query(`DROP TABLE "users";`);

    await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users";`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "temporary_users" (
        "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
        "username" varchar NOT NULL,
        "role" text NOT NULL DEFAULT 'User',
        "status" boolean NOT NULL,
        CONSTRAINT "UQ_username" UNIQUE ("username")
      );
    `);

    await queryRunner.query(`
      INSERT INTO "temporary_users" ("id", "username", "role", "status")
      SELECT
        "id",
        "username",
        json_extract("role", '$[0]'),  -- take first element of JSON array
        CASE
          WHEN "status" = '${UserStatus.Enabled}' THEN 1
          ELSE 0
        END
      FROM "users";
    `);

    await queryRunner.query(`DROP TABLE "users";`);

    await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users";`);
  }
}
