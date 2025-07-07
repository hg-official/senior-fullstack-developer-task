import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserSchemaMultiRoleAndStatus1700000000000 implements MigrationInterface {
  name = 'UpdateUserSchemaMultiRoleAndStatus1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      // Create temporary table with new schema
      await queryRunner.query(`
        CREATE TABLE users_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          roles TEXT NOT NULL DEFAULT '["regular_user"]',
          status TEXT NOT NULL DEFAULT 'Enabled' CHECK (status IN ('Enabled', 'Disabled', 'Deleted'))
        )
      `);

      // Migrate existing data
      await queryRunner.query(`
        INSERT INTO users_new (id, username, roles, status)
        SELECT 
          id,
          username,
          CASE 
            WHEN role = 'Admin' THEN '["admin_user"]'
            WHEN role = 'Editor' THEN '["editor_user"]'
            ELSE '["regular_user"]'
          END as roles,
          CASE 
            WHEN status = 1 THEN 'Enabled'
            ELSE 'Disabled'
          END as status
        FROM users
      `);

      // Drop old table and rename new table
      await queryRunner.query(`DROP TABLE users`);
      await queryRunner.query(`ALTER TABLE users_new RENAME TO users`);

      // Update existing users with proper roles based on their usernames
      await queryRunner.query(`
        UPDATE users SET roles = '["admin_user"]' WHERE username = 'admin_user'
      `);
      await queryRunner.query(`
        UPDATE users SET roles = '["regular_user"]' WHERE username = 'regular_user'
      `);
      await queryRunner.query(`
        UPDATE users SET roles = '["editor_user"]' WHERE username = 'editor_user'
      `);

    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      // Create temporary table with old schema
      await queryRunner.query(`
        CREATE TABLE users_old (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          role TEXT NOT NULL DEFAULT 'User',
          status INTEGER NULL
        )
      `);

      // Migrate data back
      await queryRunner.query(`
        INSERT INTO users_old (id, username, role, status)
        SELECT 
          id,
          username,
          CASE 
            WHEN roles LIKE '%"admin_user"%' THEN 'Admin'
            WHEN roles LIKE '%"editor_user"%' THEN 'Editor'
            ELSE 'User'
          END as role,
          CASE 
            WHEN status = 'Enabled' THEN 1
            ELSE 0
          END as status
        FROM users
      `);

      // Drop new table and rename old table
      await queryRunner.query(`DROP TABLE users`);
      await queryRunner.query(`ALTER TABLE users_old RENAME TO users`);

    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
} 