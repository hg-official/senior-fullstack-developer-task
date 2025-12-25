import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeStatusToEnum1680000000002 implements MigrationInterface {
  name = 'ChangeStatusToEnum1680000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      // Convert boolean values to enum strings using CASE
      await queryRunner.query(`
        UPDATE users 
        SET status = CASE 
          WHEN status = 1 THEN 'Enabled'
          WHEN status = 0 THEN 'Disabled'
          ELSE 'Enabled'
        END
      `);
    } catch (error) {
      console.error('Migration up error:', error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      // Convert enum strings back to boolean values using CASE
      await queryRunner.query(`
        UPDATE users 
        SET status = CASE 
          WHEN status = 'Enabled' THEN 1
          WHEN status = 'Disabled' THEN 0
          WHEN status = 'Deleted' THEN 0
          ELSE 1
        END
      `);
    } catch (error) {
      console.error('Migration down error:', error);
      throw error;
    }
  }
}
