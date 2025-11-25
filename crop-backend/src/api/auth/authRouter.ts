import express from "express";
import { register, getCountries, forgotPassword,  
     resetPassword,verifyForgotOtp, getProvinces, validateOtp, resendOtp, login, getProfile ,logout,updateProfile} from "../auth/authController";
import { authMiddleware,adminAuth } from "../../middleware/authMiddleware";

const router = express.Router();

router.post("/register", register);
router.get("/countries", getCountries);
router.get("/provinces/:iso2", getProvinces);

router.post("/validate-otp", validateOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.post("/logout", authMiddleware, logout);
router.post("/forgot-password", forgotPassword);
router.post("/verify-forgot-otp", verifyForgotOtp);
router.post("/reset-password", resetPassword);





// // -----------------------------------------


export default router;
