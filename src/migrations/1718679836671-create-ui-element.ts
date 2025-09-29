import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUiElementMigration1718679836671
  implements MigrationInterface
{
  name = "CreateUiElementMigration1718679836671";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "ui_element" (
        "id" character varying NOT NULL,
        "name" VARCHAR NULL,
        "type" VARCHAR NOT NULL,
        "placement" VARCHAR NULL DEFAULT '',
        "order" INT NULL DEFAULT 1,
        "enabled" boolean NULL DEFAULT false,
        "data" VARCHAR NULL,
        created_at TIMESTAMP DEFAULT now() NOT NULL,
        updated_at TIMESTAMP DEFAULT now() NOT NULL,
        CONSTRAINT "PK_ui_element" PRIMARY KEY ("id")
      );
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION update_modified_column()
        RETURNS TRIGGER AS $element_update$
        BEGIN
            NEW.updated_at = now();
            RETURN NEW;
        END;
        $element_update$ language 'plpgsql';
    `);

    await queryRunner.query(`
      CREATE TRIGGER element_updated_at
        BEFORE UPDATE ON ui_element
        FOR EACH ROW
        EXECUTE FUNCTION update_modified_column();
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS element_updated_at ON "ui_element";
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "ui_element";
    `);
  }
}
