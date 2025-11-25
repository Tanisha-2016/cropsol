
import knex from "../../../config/database";

export const addCategory = async (name: string) => {
  const result = await knex("categories").insert({ name }).returning("*");
  return result[0];
};

export const fetchCategories = async () => {
  return await knex("categories").select("*").orderBy("id", "desc");
};

export const modifyCategory = async (id: string, name: string) => {
  const result = await knex("categories").where({ id }).update({ name }).returning("*");
  return result[0];
};

export const removeCategory = async (id: string) => {
  return await knex("categories").where({ id }).del();
};
