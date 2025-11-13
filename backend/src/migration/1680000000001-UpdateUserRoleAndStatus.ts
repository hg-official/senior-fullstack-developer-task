import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserRoleAndStatus1680000000001 implements MigrationInterface {
  name = 'UpdateUserRoleAndStatus1680000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
        CREATE TABLE users_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT NOT NULL UNIQUE,
          roles TEXT NOT NULL,
          status TEXT NOT NULL
        );
      `);

      await queryRunner.query(`
        INSERT INTO users_new (id, username, roles, status)
        SELECT
          id,
          username,
          json_array(role),
          CASE status
            WHEN 1 THEN 'Enabled'
            ELSE 'Disabled'
          END
        FROM users;
      `);

    await queryRunner.query(`DROP TABLE users;`);

    await queryRunner.query(`
      ALTER TABLE users_new RENAME TO users;
    `);
  
  } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      // TOOD: implement down migration
      throw new Error('Missing implementation')

    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
