import { Request, Response, NextFunction } from "express";
import { registerSchema } from "../../common/validators/registerValidator";
import { registerUser, validateOtpService, resendOtpService, loginUserService ,resetPasswordService,forgotPasswordService, verifyForgotOtpService,updateProfileService ,userLogoutService} from "./authService";
import knex from "../../config/database"
import countries from "../../data/countries.json";
import provincesData from "../../data/provinces.json";
import { sendResponse, sendError } from "../../middleware/responseHandler";

// ---------------- REGISTER -----------------
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {

    // 🔥 FIX - Always convert to array BEFORE validation
    req.body.category = Array.isArray(req.body.category)
      ? req.body.category
      : [req.body.category];

    req.body.crop_product = Array.isArray(req.body.crop_product)
      ? req.body.crop_product
      : [req.body.crop_product];

    const { error } = registerSchema.validate(req.body);
    if (error) {
      return sendError(res, error.details[0].message.replace(/\"/g, ""), 400);
    }

    const { country, province, category, crop_product } = req.body;

    // Validate categories exist
    const validCategories = await knex("categories").whereIn("id", category);
    if (validCategories.length !== category.length) {
      return sendError(res, "One or more categories are invalid", 400);
    }

    // Validate crop products
    const validProducts = await knex("crop_products").whereIn("id", crop_product);
    if (validProducts.length !== crop_product.length) {
      return sendError(res, "One or more crop products are invalid", 400);
    }

    // COUNTRY CHECK
    const foundCountry = countries.find((c) => c.iso2 === country);
    if (!foundCountry) {
      return res.status(400).json({
        success: false,
        message: "Invalid country code",
      });
    }

    // PROVINCE CHECK
    const provinces = provincesData as Record<string, string[]>;
    if (!provinces[country]?.includes(province)) {
      return res.status(400).json({
        success: false,
        message: "Invalid province for selected country",
      });
    }

    // CREATE USER
    const { user_id, otp } = await registerUser(req.body);

    return sendResponse(
      res,
      true,
      "User registered successfully | OTP sent",
      { user_id, otp },
      201
    );

  } catch (err: any) {
    return sendError(res, err.message || "Something went wrong", err.statusCode || 500);
  }
};

// ---------------- GET COUNTRIES -----------------
export const getCountries = (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    data: countries,
  });
};

// ---------------- GET PROVINCES -----------------
export const getProvinces = (req: Request, res: Response) => {
  const iso2 = req.params.iso2;

  const provinces: Record<string, string[]> = provincesData;

  if (!provinces[iso2]) {
    return res.status(400).json({
      success: false,
      message: "Invalid country code",
    });
  }

  return res.status(200).json({
    success: true,
    data: provinces[iso2],
  });
};  

// ---------------- VALIDATE OTP -----------------

export const validateOtp = async (req: Request, res: Response) => {
  try {
    const { user_id, otp } = req.body;

    if (!user_id || !otp) {
      return res.status(400).json({
        success: false,
        message: "user_id & otp required",
      });
    }

    await validateOtpService(user_id, otp);

    return res.status(200).json({
      success: true,
      message: "OTP Verified Successfully",
    });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};


export const resendOtp = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({
        success: false,
        message: "user_id required",
      });
    }

    const otp = await resendOtpService(user_id);

    return res.status(200).json({
      success: true,
      message: "OTP Resent Successfully",
      otp
    });

  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// -------------------login------------------------
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        success: false,
        message: "Email and Password required",
      });

    const data = await loginUserService(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: data.token,
      user: data.user,
    });

  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// --------------------------GET PROFILE---------------------
export const getProfile = async (req: any, res: Response) => {
  try {
    const user_id = req.user.user_id;

    const user = await knex("users")
      .where("user_id", user_id)
      .first()
      .select("user_id", "name", "email", "mobile", "country", "province", "city", "category", "crop_product");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// -------------------------user profile update -----------------------
export const updateProfile = async (req: any, res: Response) => {
  try {
    const user_id = req.user.user_id;
    const data = req.body;

    const updatedUser = await updateProfileService(  data);

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (err: any) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// ---------------- USER LOGOUT ----------------
export const logout = async (req: Request, res: Response) => {
  try {
    await userLogoutService();

    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "Logout failed",
    });
  }
};

// -------------------------------------------------------------------
export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ success: false, message: "Email required" });

    const data = await forgotPasswordService(email);

    return res.status(200).json({
      success: true,
      message: "OTP sent to email",
      data: data,
      statusCode: 200
    });

  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};


export const verifyForgotOtp = async (req: Request, res: Response) => {
  try {
    const { user_id, otp } = req.body;

    if (!user_id || !otp)
      return res.status(400).json({ success: false, message: "user_id & otp required" });

    await verifyForgotOtpService(user_id, otp);  // <-- FIX

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
      statusCode: 200
    });

  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};


export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { user_id, new_password } = req.body;

    if (!user_id || !new_password)
      return res.status(400).json({ success: false, message: "user_id & new_password required" });

    await resetPasswordService(user_id, new_password);  // <-- FIX

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      statusCode: 200
    });

  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};






