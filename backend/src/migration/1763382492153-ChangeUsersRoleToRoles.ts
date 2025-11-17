import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUsersRoleToRoles1763382492153 implements MigrationInterface {
  name = 'ChangeUsersRoleToRoles1763382492153';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`
                ALTER TABLE users 
                  ALTER role DROP DEFAULT,
                  ALTER role TYPE TEXT[] USING ARRAY[role],
                  ALTER role SET DEFAULT ['User'];
            `);

      await queryRunner.query(`
                ALTER TABLE users RENAME COLUMN role TO roles
            `);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
  }
}
