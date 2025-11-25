import express from "express";
import multer from "multer";
import {
  list,
  upload,
  update,
  remove,
  getOne,
} from "./mediaController";

const router = express.Router();

// Correct multer setup — remove extra closing parenthesis
const uploadDisk = multer({
  storage: multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
  }),
});

// LIST
router.get("/", list);

// GET SINGLE
router.get("/:id", getOne);

// CREATE
router.post("/", uploadDisk.single("file"), upload);

// UPDATE — optional file
router.put("/:id", uploadDisk.single("file"), update);

// DELETE
router.delete("/:id", remove);

export default router;
