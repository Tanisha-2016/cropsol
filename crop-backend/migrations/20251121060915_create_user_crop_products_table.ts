import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("user_crop_products", (table) => {
    table.increments("id").primary();

    table
      .integer("user_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users") 
      .onDelete("CASCADE");

    table
      .integer("crop_product_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("crop_products")   
      .onDelete("CASCADE");

    table.timestamps(true, true);
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable("user_crop_products");
}
