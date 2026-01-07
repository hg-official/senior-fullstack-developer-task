import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767777706251 implements MigrationInterface {

    name = 'Migration1767777706251';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
        ALTER TABLE users
        RENAME COLUMN role to roles;
      `);

      await queryRunner.query(`
        UPDATE users
        SET roles = json_array(roles);
      `);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
        ALTER TABLE users
        RENAME COLUMN roles to role;
      `);

      await queryRunner.query(`
        UPDATE users
        SET roles = JSON_UNQUOTE(JSON_EXTRACT(roles, '$[0]'));
      `);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }

}
