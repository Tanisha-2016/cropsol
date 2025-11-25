import { Request, Response, NextFunction } from "express";
import {
  createUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService
} from "./userService";

// ---------------- CREATE USER -----------------
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      name,
      email,
      mobile,
      password,
      country,
      province,
      city,
      category,
      crop_product,
      land_size,
      crop_production_last_year
    } = req.body;

    // ---------------- FIELD-WISE VALIDATION ----------------
    const errors: any = {};   // <-- FIXED HERE

    if (!name) errors.name = "Name is required";
    if (!email) errors.email = "Email is required";
    if (!mobile) errors.mobile = "Mobile is required";
    if (!password) errors.password = "Password is required";
    if (!country) errors.country = "Country is required";
    if (!province) errors.province = "Province is required";
    if (!city) errors.city = "City is required";
    if (!category) errors.category = "Category is required";
    if (!crop_product) errors.crop_product = "Crop product is required";
    if (!land_size) errors.land_size = "Land size is required";

    // Agar koi field missing ho → yahi return
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        errors,
      });
    }

    // ---------------- CREATE USER ----------------
    const user = await createUserService(req.body);

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};


// ---------------- GET ALL USERS -----------------

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getAllUsersService();

    // Always return an array, even if empty
    return res.status(200).json({ success: true, data: users || [] });
  } catch (err) {
    next(err);
  }
};


// ---------------- GET USER BY ID -----------------
export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getUserByIdService(req.params.id);
    return res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// ---------------- UPDATE USER -----------------
export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, mobile } = req.body;

    if (!name || !email || !mobile) {
      return res.status(400).json({
        success: false,
        message: "Name, Email & Mobile are required",
      });
    }

    await updateUserService(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
    });
  } catch (err) {
    next(err);
  }
};


// ---------------- DELETE USER -----------------
export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    console.log("Deleting user with id:", id);  // <-- LOG ID

    const result = await deleteUserService(id);
    console.log("Delete result:", result);     // <-- LOG RESULT

    return res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (err: any) {
    console.error("Delete error:", err.message);  // <-- LOG ERROR
    return res.status(500).json({ success: false, message: err.message });
  }
};

