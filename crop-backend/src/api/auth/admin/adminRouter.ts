// import {
//   updateAdminProfile,
//   uploadAdminPhoto,
//   adminLogin,
//   adminLogout,
//   getAdminProfile,
//   changeAdminPassword,
//   createAdmin
// } from "./adminController";
// import { upload } from "../../../middleware/upload";
// import { Request, Response } from "express";
// import express from "express";

// import { adminAuth ,onlySuperAdmin } from "../../../middleware/authMiddleware";
// const router = express.Router();

// // --------------admin-----------------
// router.post("/admin-login", adminLogin);

// router.get("/admin/verify-token", adminAuth, (req: Request, res: Response) => {
//   const admin = (req as any).admin;

//   return res.json({
//     success: true,
//     admin,
//   });
// });

// router.post("/admin/logout", adminAuth, adminLogout);
// router.get("/admin/profile", adminAuth, getAdminProfile);
// router.put(
//   "/admin/upload-photo",
//   adminAuth,
//   upload.single("photo"),
//   uploadAdminPhoto
// );

// router.put("/admin/update-profile", adminAuth, updateAdminProfile);
// router.post("/admin/change-password", adminAuth, changeAdminPassword);

// router.post("/admin/create", adminAuth, onlySuperAdmin, createAdmin);

// // -----------------------------------------
// export default router;

// adminRouter.ts
import express from "express";
import {
  adminLogin,
  adminLogout,
  getAdminProfile,
  updateAdminProfile,
  uploadAdminPhoto,
  changeAdminPassword,
  createAdmin,
  listAdmins,
  deleteAdmin,
  getDashboardStats
} from "./adminController";
import { adminAuth, onlySuperAdmin } from "../../../middleware/authMiddleware";
import { upload } from "../../../middleware/upload";

const router = express.Router();

router.post("/admin-login", adminLogin);
router.post("/admin/logout", adminAuth, adminLogout);
router.get("/admin/profile", adminAuth, getAdminProfile);
router.put("/admin/update-profile", adminAuth, updateAdminProfile);
router.post("/admin/change-password", adminAuth, changeAdminPassword);

router.put(
  "/admin/upload-photo",
  adminAuth,
  upload.single("photo"),
  uploadAdminPhoto
);
router.get("/admin/verify-token", adminAuth, (req: any, res: any) => {
  return res.status(200).json({
    success: true,
    admin: req.admin
  });
});


// SUPER ADMIN ONLY
router.post("/admin/create", adminAuth, onlySuperAdmin, createAdmin);
router.get("/admin/list", adminAuth, listAdmins);
router.delete("/admin/delete/:id", adminAuth, deleteAdmin);
router.get("/dashboard-stats", adminAuth, getDashboardStats);


export default router;
