import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("admins", (table: Knex.TableBuilder) => {
       table.increments("id").primary();

    table.string("name").notNullable();

    table.string("email").notNullable().unique();

    table.string("password").notNullable();

    table
      .enum("role", ["ADMIN", "SUPER_ADMIN"])
      .notNullable()
      .defaultTo("ADMIN");

    table
      .enum("status", ["ACTIVE", "INACTIVE"])
      .notNullable()
      .defaultTo("ACTIVE");
      

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("admins");
}
