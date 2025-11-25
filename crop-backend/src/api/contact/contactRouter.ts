import express from "express";
import {
  submitContactForm,
  getContactMessages,
  deleteContactMessage,
} from "./contactController";

const router = express.Router();

router.post("/contact-us", submitContactForm);
router.get("/contact-us", getContactMessages);
router.delete("/contact-us/:id", deleteContactMessage);

export default router;
