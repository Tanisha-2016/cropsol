import express from "express";
import testimonialController from "./testimonialController";
import { adminAuth } from "../../middleware/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", testimonialController.getAll);   
router.get("/:id", testimonialController.getOne);

// Protected routes (JWT)
router.post("/", adminAuth, testimonialController.create);
router.put("/:id", adminAuth, testimonialController.update);
router.delete("/:id", adminAuth, testimonialController.delete);

export default router;
