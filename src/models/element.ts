import { BaseEntity, generateEntityId } from "@medusajs/medusa";
import { BeforeInsert, Column, Entity, PrimaryColumn } from "typeorm";

@Entity({
  name: "ui_element", // Table name
})
export class Element extends BaseEntity {
  @Column({ nullable: true })
  name: string;

  @Column()
  type: string;

  @Column({ nullable: true, default: "" })
  placement: string;

  @Column({ nullable: true, default: 1 })
  order: number;

  @Column({ nullable: true, default: false })
  enabled: boolean;

  @Column({ nullable: true, default: "{}" })
  data: string;

  @BeforeInsert()
  private beforeInsert(): void {
    this.id = generateEntityId(this.id, "element");
  }
}
