import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("testimonials", (table: Knex.TableBuilder) => {
    table.increments("id").primary();

    table.string("title").notNullable();
    table.text("message").notNullable();
    table.string("testimonial_name").notNullable();

    table.boolean("is_active").defaultTo(true);

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("testimonials");
}
