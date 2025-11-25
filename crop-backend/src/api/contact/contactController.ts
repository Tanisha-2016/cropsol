// src/api/contact/contactController.ts

import { Request, Response } from "express";
import { saveContactMessage, getAllContacts,
  deleteContactById, } from "./contactService";

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, message } = req.body;

    const errors: any = {};

    // NAME VALIDATION
    if (!name) {
      errors.name = "Name is required";
    } else if (name.length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Invalid email format";
    }

    // PHONE VALIDATION (10 digits only)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone) {
      errors.phone = "Phone number is required";
    } else if (!phoneRegex.test(phone)) {
      errors.phone = "Phone number must be 10 digits";
    }

    // MESSAGE VALIDATION
    if (!message) {
      errors.message = "Message is required";
    } else if (message.length < 5) {
      errors.message = "Message must be at least 5 characters";
    }

    // RETURN ALL ERRORS
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors,
        statusCode: 400
      });
    }

    // SAVE TO DB
    await saveContactMessage({ name, email, phone, message });

    return res.status(200).json({
      success: true,
      message: "Contact form submitted successfully",
      data: { contact: { name, email, phone, message } },
      statusCode: 200,
    });

  } catch (error) {
    console.error("Contact Form Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      statusCode: 500,
    });
  }
};

// ----------------------------------
// GET ALL CONTACT MESSAGES
// ----------------------------------
export const getContactMessages = async (req: Request, res: Response) => {
  try {
    const contacts = await getAllContacts();

    return res.status(200).json({
      success: true,
      data: contacts,
      statusCode: 200,
    });
  } catch (err) {
    console.error("Fetch Contacts Error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
      statusCode: 500,
    });
  }
};

// ----------------------------------
// DELETE CONTACT BY ID
// ----------------------------------
export const deleteContactMessage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await deleteContactById(Number(id));

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
        statusCode: 404,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
      statusCode: 200,
    });
  } catch (err) {
    console.error("Delete Contact Error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to delete contact",
      statusCode: 500,
    });
  }
};