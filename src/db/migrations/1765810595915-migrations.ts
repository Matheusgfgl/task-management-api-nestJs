import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migrations1765810595915 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);
      await queryRunner.query(`CREATE TABLE task(
          id UUID NOT NULL DEFAULT uuid_generate_v4(),
          title VARCHAR(255) NOT NULL,
          description VARCHAR(512) NOT NULL,
          status VARCHAR(50) NOT NULL DEFAULT 'TO_DO',
          expiration_date timestamptz NOT NULL,
          CONSTRAINT task_pk PRIMARY KEY (id)
        )`);
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`DROP TABLE IF EXISTS task;`);
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
