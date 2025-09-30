import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1759128033856 implements MigrationInterface {
    name = 'InitialMigration1759128033856'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "product" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "description" text, "priceCents" integer NOT NULL, "stock" integer NOT NULL DEFAULT '0', "imageUrl" character varying, CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "product"`);
    }

}
