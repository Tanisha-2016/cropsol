import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import jwt from "jsonwebtoken";
import knex from "../config/database"

export const authMiddleware = (req: any, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized – No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded: any = verifyToken(token);

    req.user = decoded; //   email

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};



export const adminAuth = async (req: any, res: Response, next: NextFunction) => {
  const token = req.cookies.admin_token;

  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // FIXED: ab sirf id use hoga
    const admin = await knex("admins").where("id", decoded.id).first();

    if (!admin) {
      return res.status(401).json({ success: false, message: "Admin not found" });
    }

    req.admin = admin;
    next();

  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export const onlySuperAdmin = (req: any, res: Response, next: NextFunction) => {
  if (req.admin.role !== "SUPER_ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Only SUPER ADMIN allowed.",
    });
  }
  next();
};
