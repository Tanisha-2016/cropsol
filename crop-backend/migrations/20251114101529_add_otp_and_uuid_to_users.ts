import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.alterTable("users", (table: Knex.TableBuilder) => {
      // table.increments("id").primary();
    table.string("otp").nullable();
    table.dateTime("otp_expiry").nullable();
    table.boolean("is_verified").defaultTo(false);
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.alterTable("users", (table: Knex.TableBuilder) => {
    table.dropColumn("id");
    table.dropColumn("otp");
    table.dropColumn("otp_expiry");
    table.dropColumn("is_verified");
  });
}
