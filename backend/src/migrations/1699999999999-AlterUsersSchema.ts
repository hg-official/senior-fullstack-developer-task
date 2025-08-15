import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterUsersSchema1699999999999 implements MigrationInterface {
  name = 'AlterUsersSchema1699999999999'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`PRAGMA foreign_keys=off;`);

    // Create new table with required schema
    await queryRunner.query(`
      CREATE TABLE "users_new" (
        "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
        "username" varchar NOT NULL UNIQUE,
        "roles" text NOT NULL DEFAULT '["User"]',
        "status" text NOT NULL DEFAULT 'Enabled',
        CHECK (status in ('Enabled','Disabled','Deleted'))
      );
    `);

    // Copy existing data
    try {
      await queryRunner.query(`
        INSERT INTO "users_new" ("id","username")
        SELECT "id","username" FROM "users";
      `);
      await queryRunner.query(`DROP TABLE "users";`);
    } catch (e) {
      // If table didn't exist before, ignore
    }
    await queryRunner.query(`ALTER TABLE "users_new" RENAME TO "users";`);
    await queryRunner.query(`PRAGMA foreign_keys=on;`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`PRAGMA foreign_keys=off;`);

    await queryRunner.query(`
      CREATE TABLE "users_old" (
        "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
        "username" varchar NOT NULL UNIQUE,
        "role" varchar NOT NULL DEFAULT 'User',
        "status" boolean NOT NULL
      );
    `);

    await queryRunner.query(`
      INSERT INTO "users_old" ("id","username","role","status")
      SELECT
        "id",
        "username",
        json_extract(CASE WHEN "roles" IS NULL OR "roles" = '' THEN '["User"]' ELSE "roles" END, '$[0]') as role,
        CASE WHEN "status" = 'Enabled' THEN 1 ELSE 0 END as status
      FROM "users";
    `);

    await queryRunner.query(`DROP TABLE "users";`);
    await queryRunner.query(`ALTER TABLE "users_old" RENAME TO "users";`);
    await queryRunner.query(`PRAGMA foreign_keys=on;`);
  }
}
