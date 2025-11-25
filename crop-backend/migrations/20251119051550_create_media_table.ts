import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("media", (table: Knex.TableBuilder) => {
        table.increments("id").primary();

    table.enum("type", ["image", "video"]).notNullable();

    table.string("title").nullable();
    table.text("description").nullable();

    table.string("url").notNullable();           
    table.string("thumbnail").nullable();         
    table.string("filename").notNullable();
    table.string("mimetype").notNullable();
    table.bigInteger("size").notNullable();

    table.string("category").nullable();          

    table.string("created_by").nullable();       

    table.boolean("is_active").defaultTo(true);

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("media");
}
