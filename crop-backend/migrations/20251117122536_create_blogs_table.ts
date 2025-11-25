import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("blogs", (table: Knex.TableBuilder) => {
        table.increments("id").primary();

    table.string("title").notNullable();
    table.text("sub_title").notNullable();
    table.text("content").notNullable();
    table.string("banner_image").notNullable();
    table.string("author").notNullable();
    table.timestamp("published_date").defaultTo(knex.fn.now());

    // MySQL ENUM — No NOT NULL required, but recommended
    table
      .enum("category", ["featured", "latest", "trending"])
      .notNullable()
      .defaultTo("latest");

    table.boolean("is_active").defaultTo(true);

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("blogs");
}
