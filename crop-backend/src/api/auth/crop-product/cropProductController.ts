import { Request, Response, NextFunction } from "express";
import { addProduct, fetchProducts, fetchProductsByCategory } from "./cropProductService";
import knex from "../../../config/database"

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, category_id } = req.body;
    const product = await addProduct(name, category_id);
    res.status(201).json({ success: true, message: "Product added", data: product });
  } catch (err) {
    next(err);
  }
};


export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category_id } = req.query;

    // MULTIPLE category IDs
    if (category_id) {
      const ids = String(category_id)
        .split(",")
        .map((id) => Number(id.trim()))
        .filter((id) => !isNaN(id));

      const products = await knex("crop_products")
        .whereIn("category_id", ids)
        .select("*");

      return res.status(200).json({
        success: true,
        data: products,
      });
    }

    // Return all products if no category_id passed
    const products = await knex("crop_products").select("*");
    return res.status(200).json({
      success: true,
      data: products,
    });

  } catch (err) {
    next(err);
  }
};


export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, category_id } = req.body;

    const product = await knex("crop_products")
      .where({ id: req.params.id })
      .update({ name, category_id })
      .returning("*");

    res.json({ success: true, data: product[0] });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await knex("crop_products").where({ id: req.params.id }).del();
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};
