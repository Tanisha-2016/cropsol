import knex from "../../config/database";
import { v4 as uuidv4 } from "uuid";
import { logActivity } from "../../common/helpers/activityLogger";

// ---------------- CREATE TESTIMONIAL ----------------
export const createTestimonialService = async (data: any) => {
  try {
    const id = uuidv4();

    await knex("testimonials").insert({
      id,
      title: data.title,
      message: data.message,
      testimonial_name: data.testimonial_name,
    });

    return { id };
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || "Failed to create testimonial");
    e.statusCode = 500;
    throw e;
  }
};

// ---------------- GET ALL TESTIMONIALS ----------------
export const getAllTestimonialsService = async () => {
  try {
    return await knex("testimonials").orderBy("id", "desc");
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || "Failed to fetch testimonials");
    e.statusCode = 500;
    throw e;
  }
};

// ---------------- GET TESTIMONIAL BY ID ----------------
export const getTestimonialByIdService = async (id: string) => {
  try {
    const data = await knex("testimonials").where({ id }).first();

    if (!data) {
      const e: any = new Error("Testimonial not found");
      e.statusCode = 404;
      throw e;
    }

    return data;
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || err.message);
    e.statusCode = err.statusCode || 500;
    throw e;
  }
};

// ---------------- UPDATE TESTIMONIAL ----------------
export const updateTestimonialService = async (id: string, data: any) => {
  try {
    const updated = await knex("testimonials").where({ id }).update({
      ...data,
    });

    if (!updated) {
      const e: any = new Error("Testimonial not found");
      e.statusCode = 404;
      throw e;
    }

    return true;
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || err.message);
    e.statusCode = err.statusCode || 500;
    throw e;
  }
};

// ---------------- DELETE TESTIMONIAL ----------------
export const deleteTestimonialService = async (id: string) => {
  try {
    const deleted = await knex("testimonials").where({ id }).del();

    if (!deleted) {
      const e: any = new Error("Testimonial not found");
      e.statusCode = 404;
      throw e;
    }

    return true;
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || err.message);
    e.statusCode = err.statusCode || 500;
    throw e;
  }
};
