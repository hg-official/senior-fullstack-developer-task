import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialUserRoleSetup1680000000000 implements MigrationInterface {
  name = 'InitialUserRoleSetup1680000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      console.log('InitialUserRoleSetup:: starting up migration');

      await queryRunner.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT NOT NULL UNIQUE,
                    roles TEXT NOT NULL 
                      DEFAULT '["regular"]'
                      CHECK (json_valid(roles) = 1 AND json_type(roles) = 'array'),
                    status TEXT NOT NULL DEFAULT 'Enabled'
                      CHECK (status IN ('Enabled','Disabled','Deleted'))
                )
            `);
      console.log(
        'InitialUserRoleSetup:: created users table with roles as JSON array and status enum',
      );

      await queryRunner.query(`
                INSERT OR IGNORE INTO users (username, roles, status) VALUES
                ('admin_user', '["admin"]', 'Enabled'),
                ('regular_user', '["regular"]', 'Enabled'),
                ('editor_user', '["editor"]', 'Disabled'),
                ('deleted_user', '["regular"]', 'Deleted')
            `);
      console.log('InitialUserRoleSetup:: inserted seed users with statuses');

      console.log('InitialUserRoleSetup:: migration up completed successfully');
    } catch (error) {
      console.error('InitialUserRoleSetup:: migration up error', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      console.log('InitialUserRoleSetup:: starting down migration');

      await queryRunner.query(`DROP TABLE IF EXISTS users`);
      console.log('InitialUserRoleSetup:: dropped users table');

      console.log(
        'InitialUserRoleSetup:: migration down completed successfully',
      );
    } catch (error) {
      console.error('InitialUserRoleSetup:: migration down error', error);
      throw error;
    }
  }
}
