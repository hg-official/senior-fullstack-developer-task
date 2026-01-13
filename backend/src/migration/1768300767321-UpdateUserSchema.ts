import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserSchema1768300767321 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      // Create temporary table with new schema
      await queryRunner.query(`
            CREATE TABLE "temp_users" (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                roles TEXT NOT NULL,
                status TEXT NOT NULL
            )
        `);

      // Migrate data from old table to new table
      await queryRunner.query(`
            INSERT INTO "temp_users" (id, username, roles, status)
            SELECT 
                id, 
                username, 
                '["' || role || '"]', 
                CASE 
                    WHEN status = 1 THEN 'Enabled' 
                    ELSE 'Disabled' 
                END
            FROM "users";
        `);

      await queryRunner.query(`DROP TABLE "users"`);
      await queryRunner.query(`ALTER TABLE "temp_users" RENAME TO "users"`);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // In case we need rollback
    try {
      await queryRunner.query(`
            CREATE TABLE "users_bkup" (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                role TEXT NOT NULL DEFAULT 'User',
                status INTEGER NULL
            )
        `);

      await queryRunner.query(`
            INSERT INTO "users_bkup" (id, username, role, status)
            SELECT 
                id, 
                username, 
                json_extract(roles, '$[0]'),
                CASE 
                    WHEN status = 'Enabled' THEN 1 
                    ELSE 0 
                END
            FROM "users";
        `);
      await queryRunner.query(`DROP TABLE "users"`);
      await queryRunner.query(`ALTER TABLE "users_bkup" RENAME TO "users"`);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
