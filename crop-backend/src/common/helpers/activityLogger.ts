import knex from "../../config/database";

export const logActivity = async (type: string, ref_id: number | string | null = null) => {
  await knex("activity_logs").insert({
    type,
    ref_id,
  });
};

