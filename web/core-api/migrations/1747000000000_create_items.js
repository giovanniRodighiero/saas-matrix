import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = {
  id: { type: "serial", primaryKey: true },
  timestamps: {
    type: "timestamptz",
    notNull: true,
    default: { raw: "now()" },
  },
};

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("items", {
    id: "id",
    name: { type: "varchar(255)", notNull: true },
    description: { type: "text" },
    created_at: "timestamps",
    updated_at: "timestamps",
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable("items");
}
