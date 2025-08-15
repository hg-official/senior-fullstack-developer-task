import { MigrationInterface, QueryRunner } from "typeorm";

export class BackfillUsersData1700000000000 implements MigrationInterface {
  name = 'BackfillUsersData1700000000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "users"
      SET "roles" = CASE
        WHEN "roles" IS NULL OR TRIM("roles") = '' THEN '["User"]'
        ELSE "roles"
      END
    `);

    await queryRunner.query(`
      UPDATE "users"
      SET "status" = CASE
        WHEN "status" IS NULL OR TRIM("status") = '' THEN 'Enabled'
        ELSE "status"
      END
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // no-op
  }
}
