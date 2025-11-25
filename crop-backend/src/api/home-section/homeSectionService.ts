import db from "../../config/database";
import { HomeSection } from "../../models/HomeSection";

export const getHomeSectionData = async () => {
  return await db("home_section").first();
};

export const saveHomeSectionData = async (payload: HomeSection) => {
  const [id] = await db("home_section").insert(payload);
  return { id, ...payload };
};

export const updateHomeSectionById = async (id: number, payload: HomeSection) => {
  await db("home_section").update(payload).where({ id });
  return { id, ...payload };
};

export const deleteHomeSectionById = async (id: number) => {
  return await db("home_section").where({ id }).del();
};
