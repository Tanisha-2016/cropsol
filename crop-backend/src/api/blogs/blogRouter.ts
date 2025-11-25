import express from "express";
import blogController from "./blogController";
import { adminAuth } from "../../middleware/authMiddleware";
import { upload } from "../../middleware/upload";

const router = express.Router();

// CREATE (with upload)
router.post("/", adminAuth, upload.single("banner_image"), blogController.create);

// UPDATE (with upload)
router.put("/:id", adminAuth, upload.single("banner_image"), blogController.update);

// DELETE
router.delete("/:id", adminAuth, blogController.delete);

// PUBLIC
router.get("/:id", blogController.getOne);
router.get("/", blogController.getAll);

export default router;
