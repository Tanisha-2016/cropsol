
import knex from "../../config/database";
import path from "path";
import fs from "fs";

export const createMediaRecord = async (data: any) => {
  const [id] = await knex("media").insert({
    type: data.type,
    title: data.title,
    description: data.description,
    url: data.url,
    filename: data.filename,
    mimetype: data.mimetype,
    size: data.size,
    category: data.category,
    created_by: data.created_by || "ADMIN",
    created_at: new Date(),
    updated_at: new Date(),
    is_active: 1,
  });

  return await knex("media").where({ id }).first();
};

export const listMedia = async () => {
  return await knex("media")
    .where("is_active", 1)
    .orderBy("created_at", "desc");
};

export const getMediaById = async (id: number) => {
  return await knex("media").where({ id }).first();
};

export const updateMediaRecord = async (id: number, data: any) => {
  // Build update object dynamically
  const update: any = {
    title: data.title,
    description: data.description,
    category: data.category,
    updated_at: new Date(),
  };

  // Only update file info if a new file exists
  if (data.url) update.url = data.url;
  if (data.filename) update.filename = data.filename;
  if (data.mimetype) update.mimetype = data.mimetype;
  if (data.size) update.size = data.size;
  if (data.type) update.type = data.type;

  const result = await knex("media").where({ id }).update(update);
  return result > 0;
};


export const deleteMediaRecord = async (id: number) => {
  const item = await knex("media").where({ id }).first();
  if (!item) return false;

  try {
    if (item.filename) {
      const filePath = path.join(process.cwd(), "uploads", item.filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  } catch (e) {
    console.log("File delete error", e);
  }

  await knex("media").where({ id }).del();
  return true;
};
