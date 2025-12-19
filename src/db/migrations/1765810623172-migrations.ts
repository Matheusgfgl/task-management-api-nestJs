import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migrations1765810623172 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`CREATE TABLE "user"(
        id UUID NOT NULL DEFAULT uuid_generate_v4(),
        username VARCHAR(255) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        CONSTRAINT user_pk_id PRIMARY KEY (id),
        CONSTRAINT user_un_username UNIQUE (username)
    )`);
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    try {
      await queryRunner.query(`DROP TABLE IF EXISTS user;`);
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
