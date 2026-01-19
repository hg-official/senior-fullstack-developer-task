import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class  UserStatusEnhancement1768833072285 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('users', 'status', 'status_old');

    await queryRunner.addColumn(
      'users',
      new TableColumn({
        name: 'status',
        type: 'varchar',
        isNullable: false,
        default: "'Enabled'",
      }),
    );

    await queryRunner.query(`
      UPDATE users
      SET status = CASE 
        WHEN status_old = 1 THEN 'Enabled' 
        ELSE 'Disabled' 
      END
    `);

    await queryRunner.dropColumn('users', 'status_old');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('users', 'status', 'status_new');

    await queryRunner.addColumn('users', new TableColumn({
      name: 'status',
      type: 'boolean',
      isNullable: false,
      default: 1,
    }));

    await queryRunner.query(`
      UPDATE users 
      SET status = CASE
        WHEN status_new = 'Enabled' THEN 1 
        ELSE 0 
      END
    `);

    await queryRunner.dropColumn('users', 'status_new');
  }
}
