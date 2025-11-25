import express from "express";
import { upload } from "../../middleware/upload";
import { createAudio, getAudios, getFeaturedAudios, deleteAudio,updateAudio } from "../audio/audioController";

const router = express.Router();

// CREATE AUDIO (image + audio)
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "audio", maxCount: 1 },
  ]),
  createAudio
);
router.put(
  "/:id",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "audio", maxCount: 1 },
  ]),
  updateAudio
);

// ALL AUDIOS
router.get("/", getAudios);

// FEATURED AUDIOS
router.get("/featured", getFeaturedAudios);

// DELETE AUDIO
router.delete("/:id", deleteAudio);

export default router;
