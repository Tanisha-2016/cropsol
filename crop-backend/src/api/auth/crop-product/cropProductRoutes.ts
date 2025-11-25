import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "./cropProductController";

const router = express.Router();

router.post("/", createProduct);      
router.get("/", getProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);


router.use((req, res, next) => {
  console.log("📌 CropProduct Route middleware HIT: ", req.method, req.url);
  next();
});


export default router;
