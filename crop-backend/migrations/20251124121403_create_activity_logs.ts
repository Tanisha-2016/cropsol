import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("activity_logs", (table) => {
    table.increments("id").primary();
    table.string("type").notNullable(); // user, blog, media, testimonial, contact, audio
    table.integer("ref_id").unsigned().nullable(); // related table row ID
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("activity_logs");
}
