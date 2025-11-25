import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "./userController";
import { adminAuth } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", adminAuth, getAllUsers);
router.get("/:id", adminAuth, getUserById);
router.post("/", adminAuth, createUser);
router.put("/:id", adminAuth, updateUser);
router.delete("/:id", adminAuth, deleteUser);

export default router;
