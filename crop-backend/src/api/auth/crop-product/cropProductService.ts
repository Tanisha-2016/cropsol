import knex from "../../../config/database";

export const addProduct = async (name: string, category_id: number) => {
  return await knex("crop_products").insert({ name, category_id });
};

export const fetchProducts = async () => {
  return await knex("crop_products").select("*");
};
export const fetchProductsByCategory = async (category_id: number) => {
  return await knex("crop_products")
    .where("category_id", Number(category_id))
    .select("*");
};

