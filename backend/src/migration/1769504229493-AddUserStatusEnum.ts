import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserStatusEnum1769504229493 implements MigrationInterface {
    name = 'AddUserStatusEnum1769504229493'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "status" boolean NOT NULL, "roles" json NOT NULL DEFAULT ('["User"]'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "temporary_users"("id", "username", "status", "roles") SELECT "id", "username", "status", "roles" FROM "users"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users"`);
        await queryRunner.query(`CREATE TABLE "temporary_users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "status" text NOT NULL DEFAULT ('Enabled'), "roles" json NOT NULL DEFAULT ('["User"]'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "temporary_users"("id", "username", "status", "roles") SELECT "id", "username", "status", "roles" FROM "users"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users"`);
        await queryRunner.query(`
          UPDATE "users"
          SET "status" =
            CASE
              WHEN CAST("status" AS INTEGER) = 1 THEN 'Enabled'
              ELSE 'Disabled'
            END
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" RENAME TO "temporary_users"`);
        await queryRunner.query(`CREATE TABLE "users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "status" boolean NOT NULL, "roles" json NOT NULL DEFAULT ('["User"]'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "users"("id", "username", "status", "roles") SELECT "id", "username", "status", "roles" FROM "temporary_users"`);
        await queryRunner.query(`DROP TABLE "temporary_users"`);
        await queryRunner.query(`ALTER TABLE "users" RENAME TO "temporary_users"`);
        await queryRunner.query(`CREATE TABLE "users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar NOT NULL, "status" boolean NOT NULL, "roles" json NOT NULL DEFAULT ('["User"]'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "users"("id", "username", "status", "roles") SELECT "id", "username", "status", "roles" FROM "temporary_users"`);
        await queryRunner.query(`DROP TABLE "temporary_users"`);
        await queryRunner.query(`
          UPDATE "users"
          SET "status" =
            CASE
              WHEN "status" = 'Enabled' THEN 1
              ELSE 0
            END
        `);
    }

}
