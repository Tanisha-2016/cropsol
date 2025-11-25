// src/api/homeSection/homeSectionRouter.ts

import { Router } from "express";
import {
  getHomeSection,
  createHomeSection,
  updateHomeSection,
  deleteHomeSection,
} from "./homeSectionController";

import { adminAuth } from "../../middleware/authMiddleware";
import { upload } from "../../middleware/upload";

const router = Router();

// PUBLIC
router.get("/home-section", getHomeSection);

// ADMIN
router.post(
  "/home-section",
  adminAuth,
  upload.fields([
    { name: "home_banner_image", maxCount: 1 },
    { name: "home_video", maxCount: 1 },
  ]),
  createHomeSection
);

// UPDATE with file upload
router.put(
  "/home-section/:id",
  adminAuth,
  upload.fields([
    { name: "home_banner_image", maxCount: 1 },
    { name: "home_video", maxCount: 1 },
  ]),
  updateHomeSection
);
router.delete("/home-section/:id", adminAuth, deleteHomeSection);

export default router;
