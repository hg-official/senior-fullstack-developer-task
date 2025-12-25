import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeRoleToRoles1680000000001 implements MigrationInterface {
  name = 'ChangeRoleToRoles1680000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      // Step 1: Add the new 'roles' column (JSON array)
      await queryRunner.query(`
        ALTER TABLE users ADD COLUMN roles TEXT NOT NULL DEFAULT '["User"]'
      `);

      // Step 2: Update existing records - convert single role to JSON array
      await queryRunner.query(`
        UPDATE users 
        SET roles = '["Admin"]' 
        WHERE role = 'Admin'
      `);

      await queryRunner.query(`
        UPDATE users 
        SET roles = '["Editor"]' 
        WHERE role = 'Editor'
      `);

      await queryRunner.query(`
        UPDATE users 
        SET roles = '["User"]' 
        WHERE role = 'User'
      `);

      // Step 3: Drop the old 'role' column
      await queryRunner.query(`
        ALTER TABLE users DROP COLUMN role
      `);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      // Step 1: Add back the 'role' column
      await queryRunner.query(`
        ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'User'
      `);

      // Step 2: Convert JSON roles back to single role
      await queryRunner.query(`
        UPDATE users 
        SET role = 'Admin' 
        WHERE roles LIKE '%"Admin"%'
      `);

      await queryRunner.query(`
        UPDATE users 
        SET role = 'Editor' 
        WHERE roles LIKE '%"Editor"%' AND roles NOT LIKE '%"Admin"%'
      `);

      await queryRunner.query(`
        UPDATE users 
        SET role = 'User' 
        WHERE roles NOT LIKE '%"Admin"%' AND roles NOT LIKE '%"Editor"%'
      `);

      // Step 3: Drop the 'roles' column
      await queryRunner.query(`
        ALTER TABLE users DROP COLUMN roles
      `);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}

