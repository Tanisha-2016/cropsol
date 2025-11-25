
import knex from "../../config/database";
import { logActivity } from "../../common/helpers/activityLogger";

// ---------------- CREATE BLOG ----------------
export const createBlogService = async (data: any) => {
  const inserted = await knex("blogs").insert({
    title: data.title,
    sub_title: data.sub_title,
    content: data.content,
    banner_image: data.banner_image,
    author: data.author,
    category: data.category ? data.category.toLowerCase() : "featured", // save category properly
    published_date: data.published_date || new Date(),
    is_active: 1,
  });
  const id = inserted[0];
    await logActivity("blog", id);
  return { id };
};

// ---------------- GET ALL BLOGS ----------------
export const getAllBlogsService = async (category?: string) => {
  const cat = category?.toLowerCase();

  let query = knex("blogs")
    .where("is_active", 1)
    .orderBy("published_date", "desc");

  if (cat === "featured" || cat === "trending") {
    query = query.andWhere("category", cat);
  }

  return await query;
};



// ---------------- GET BLOG BY ID ----------------
export const getBlogByIdService = async (id: string) => {
  const blog = await knex("blogs").where({ id }).first();

  if (!blog) {
    const e: any = new Error("Blog not found");
    e.statusCode = 404;
    throw e;
  }

  return blog;
};


// ---------------- UPDATE BLOG ----------------
export const updateBlogService = async (id: string, data: any) => {
  const updated = await knex("blogs")
    .where({ id })
    .update({
      ...data,
      updated_at: new Date(),
    });

  if (!updated) {
    const e: any = new Error("Blog not found");
    e.statusCode = 404;
    throw e;
  }
 await logActivity("blog", id);
  return true;
};


// ---------------- DELETE BLOG ----------------
export const deleteBlogService = async (id: string) => {
  const deleted = await knex("blogs").where({ id }).del();

  if (!deleted) {
    const e: any = new Error("Blog not found");
    e.statusCode = 404;
    throw e;
  }
 await logActivity("blog", id);

  return true;
};
