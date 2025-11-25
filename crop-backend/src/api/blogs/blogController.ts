
import { Request, Response, NextFunction } from "express";
import {
  createBlogService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
  deleteBlogService
} from "./blogService";
import { sendResponse, sendError } from "../../middleware/responseHandler";


// ---------------- CREATE BLOG -----------------
const create = async (req: any, res: Response, next: NextFunction) => {
  try {
    const banner = req.file ? `/uploads/${req.file.filename}` : null;

    if (!req.body.title || !req.body.content || !banner) {
      return sendError(res, "Title, Content & Banner Image required!", 400);
    }

    req.body.banner_image = banner;
    req.body.author = req.admin.email;

    const blog = await createBlogService(req.body);

    return sendResponse(res, true, "Blog created successfully", blog, 201);

  } catch (err) {
    next(err);
  }
};


// ---------------- GET ALL BLOGS -----------------
const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = req.query.category as string;
    const blogs = await getAllBlogsService(category);

    return sendResponse(res, true, "Blogs fetched successfully", blogs, 200);
  } catch (err) {
    next(err);
  }
};


// ---------------- GET ONE BLOG -----------------
const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const blog = await getBlogByIdService(req.params.id);
    return sendResponse(res, true, "Blog details fetched", blog, 200);
  } catch (err) {
    next(err);
  }
};


// ---------------- UPDATE BLOG -----------------
const update = async (req: any, res: Response, next: NextFunction) => {
  try {
    if (req.file) {
      req.body.banner_image = `/uploads/${req.file.filename}`;
    }

    await updateBlogService(req.params.id, req.body);

    return sendResponse(res, true, "Blog updated successfully", {}, 200);

  } catch (err) {
    next(err);
  }
};


// ---------------- DELETE BLOG -----------------
const remove = async (req: any, res: Response, next: NextFunction) => {
  try {
    await deleteBlogService(req.params.id);

    return sendResponse(res, true, "Blog deleted successfully", {}, 200);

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
