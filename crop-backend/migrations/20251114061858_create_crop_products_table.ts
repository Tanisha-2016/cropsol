import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("crop_products", (table: Knex.TableBuilder) => {
    table.increments("id").primary();               

    table.string("name").notNullable();              

    table
      .integer("category_id")                       
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("categories")
      .onDelete("CASCADE");                          

    table.timestamps(true, true);                  
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable("crop_products");
}
