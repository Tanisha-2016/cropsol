import { Request, Response, NextFunction } from "express";
import {
  createTestimonialService,
  getAllTestimonialsService,
  getTestimonialByIdService,
  updateTestimonialService,
  deleteTestimonialService
} from "./testimonialService";

// ---------------- CREATE TESTIMONIAL -----------------
const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, message, testimonial_name } = req.body;

    // 🔥 VALIDATION
    if (!title || !message || !testimonial_name) {
      return res.status(400).json({
        success: false,
        message: "All fields (title, message, testimonial_name) are required",
      });
    }

    const testimonial = await createTestimonialService(req.body);

    return res.status(201).json({
      success: true,
      message: "Testimonial created successfully",
      data: testimonial,
    });
  } catch (err) {
    next(err);
  }
};


// ---------------- UPDATE TESTIMONIAL -----------------
const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, message, testimonial_name } = req.body;

    // 🔥 VALIDATION
    if (!title || !message || !testimonial_name) {
      return res.status(400).json({
        success: false,
        message: "All fields (title, message, testimonial_name) are required",
      });
    }

    await updateTestimonialService(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Testimonial updated",
    });
  } catch (err) {
    next(err);
  }
};


// ---------------- GET ALL TESTIMONIALS -----------------
const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAllTestimonialsService();

    if (!data || data.length === 0) {
      const e: any = new Error("No testimonials found");
      e.statusCode = 404;
      throw e;
    }

    return res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// ---------------- GET ONE TESTIMONIAL -----------------
const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getTestimonialByIdService(req.params.id);

    return res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};


// ---------------- DELETE TESTIMONIAL -----------------
const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteTestimonialService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Testimonial deleted",
    });
  } catch (err) {
    next(err);
  }
};

export default {
  create,
  getAll,
  getOne,
  update,
  delete: remove,
};
