import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("users", (table: Knex.TableBuilder) => {
    // table.increments("id").primary();
    table.string("name").notNullable();
    table.string("email").unique().notNullable();
    table.string("mobile").notNullable();
    table.string("password").notNullable();
    table.string("country").notNullable();
    table.string("province").notNullable();
    table.string("city").notNullable();
    table.string("category").notNullable();
    table.string("crop_product").notNullable();
    table.string("land_size").notNullable();
    table.string("crop_production_last_year").notNullable();

    table.enum("user_type", ["admin", "user"]).defaultTo("user");
    table.string("role").defaultTo("User");

    table.timestamps(true, true);
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable("users");
}
