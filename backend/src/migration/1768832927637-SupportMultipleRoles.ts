import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class  SupportMultipleRoles1768832927637 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {

    await queryRunner.addColumn('users', new TableColumn({
      name: 'roles',
      type: 'text',
      isNullable: false,
      default: "'[\"Regular\"]'",
    }));

    await queryRunner.query(`
      UPDATE users
      SET roles = json_array(
        CASE 
          WHEN role IN ('Regular', 'Editor', 'Admin') THEN role
          ELSE 'Regular' 
        END
      )
    `);

    await queryRunner.dropColumn('users', 'role');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn('users', new TableColumn({
      name: 'role',
      type: 'varchar',
      isNullable: false,
      default: "'Regular'",
    }));

    await queryRunner.query(`UPDATE users SET role = json_extract(roles, '$[0]')`);
    await queryRunner.dropColumn('users', 'roles');
  }
}