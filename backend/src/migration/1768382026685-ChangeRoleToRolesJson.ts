import { MigrationInterface, QueryRunner } from 'typeorm';

export class $ChangeRoleToRolesJson1768382026685 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      // create a new temp table called to
      await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS users_temp (
                id Integer Primary Key AutoIncrement,
                username TEXT NOT NULL UNIQUE,
                roles TEXT NOT NULL,
                status TEXT NOT NULL
        )`);

      // insert the data from the users table into the users_temp table
      await queryRunner.query(`
            INSERT INTO users_temp (id, username, roles, status)
            SELECT 
                id, username, '["' || role || '"]',
                CASE WHEN status = 1 
                    THEN 'Enabled' 
                    ELSE 'Disabled' END
                FROM users;
            from users;

        `);

      // drop the users table
      await queryRunner.query('DROP TABLE IF EXISTS users');

      // rename the users_temp table to users
      await queryRunner.query('ALTER TABLE users_temp RENAME TO users');
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
