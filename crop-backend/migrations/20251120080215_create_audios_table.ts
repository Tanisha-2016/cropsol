import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("audios", (table) => {
        table.increments("id").primary();
    table.string("title").notNullable();
    table.string("image").nullable();      
    table.string("audio").notNullable();  
    table.string("duration").nullable();   
    table.boolean("is_featured").defaultTo(false);
    table.boolean("is_active").defaultTo(true);
    table.string("created_by").nullable();
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("audios");
}
