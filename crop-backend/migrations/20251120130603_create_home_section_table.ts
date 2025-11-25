import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("home_section", (table) => {
    table.increments("id").primary(); // Auto Increment ID

    table.string("title").notNullable();
    table.text("description").notNullable();

    table.string("home_video").nullable();
    table.string("home_banner_image").nullable();

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table
      .timestamp("updated_at")
      .defaultTo(knex.raw("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"));
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("home_section");
}
