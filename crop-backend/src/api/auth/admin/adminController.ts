import knex from "../../../config/database"
import { generateToken } from "../../../utils/jwt"; 
import  {adminLoginService,adminLogoutService,getAdminProfileService} from "./adminService"
import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import moment from "moment";

// -----------------------------------------------------------------------


// ------------------------admin login------------------------
export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const admin = await knex("admins").where("email", email).first();
    if (!admin) return res.status(400).json({ success: false, message: "Invalid email or password" });

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) return res.status(400).json({ success: false, message: "Invalid email or password" });

    const token = generateToken({
      id: admin.id,
      email: admin.email,
      role: admin.role,
    });

    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        profile_photo: admin.profile_photo
      }
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: "Login failed" });
  }
};

// --------------------------ADMIN LOGOUT-------------------------
export const adminLogout = async (req: Request, res: Response) => {
  try {
    await adminLogoutService();

    res.clearCookie("admin_token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully",
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "Logout failed",
    });
  }
};


// -------------------- GET ADMIN PROFILE --------------------
export const getAdminProfile = async (req: any, res: Response) => {
  try {
    const id = req.admin.id;

    const admin = await getAdminProfileService(id);

    return res.status(200).json({
      success: true,
      message: "Admin profile fetched successfully",
      admin,
      statusCode: 200,
    });
  } catch (err: any) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};


// -------------------- UPDATE ADMIN PROFILE --------------------
export const updateAdminProfile = async (req: any, res: Response) => {
  try {
    const id = req.admin.id;
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name & Email are required",
      });
    }

    const existingEmail = await knex("admins")
      .where("email", email)
      .andWhereNot("id", id)
      .first();

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already in use",
      });
    }

    await knex("admins").where("id", id).update({ name, email });

    return res.json({
      success: true,
      message: "Profile updated successfully",
      statusCode: 200,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// -------------------- UPDATE ADMIN PASSWORD --------------------
export const changeAdminPassword = async (req: any, res: Response) => {
  try {
    const id = req.admin.id;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Both passwords are required",
      });
    }

    const admin = await knex("admins").where("id", id).first();

    const match = await bcrypt.compare(currentPassword, admin.password);

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Current password incorrect",
      });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await knex("admins").where("id", id).update({ password: hashed });

    return res.json({
      success: true,
      message: "Password updated successfully",
      statusCode: 200,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const uploadAdminPhoto = async (req: any, res: Response) => {
  try {
    const id = req.admin.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No photo uploaded",
      });
    }

    const photoUrl = `/uploads/${req.file.filename}`;

    await knex("admins").where("id", id).update({ profile_photo: photoUrl });

    return res.status(200).json({
      success: true,
      message: "Profile photo updated successfully",
      photo: photoUrl,
      statusCode: 200,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to upload photo",
    });
  }
};

// ------------------------ CREATE ADMIN (SUPER ADMIN ONLY) ------------------------
export const createAdmin = async (req: any, res: any) => {
  try {
    const { name, email, password, role } = req.body;

    if (!["ADMIN"].includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const exist = await knex("admins").where("email", email).first();
    if (exist) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const hashPwd = await bcrypt.hash(password, 10);

    const [id] = await knex("admins").insert({
      name,
      email,
      password: hashPwd,
      role: "ADMIN",
    });

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      id
    });

  } catch {
    return res.status(500).json({ success: false, message: "Creation failed" });
  }
};


export const listAdmins = async (req: any, res: any) => {
  try {
    const admins = await knex("admins").select("id", "name", "email", "role");
    return res.json({ success: true, admins });
  } catch {
    return res.status(500).json({ success: false, message: "Error loading admins" });
  }
};
export const deleteAdmin = async (req: any, res: any) => {
  try {
    const myRole = req.admin.role;
    const deleteId = req.params.id;

    const userToDelete = await knex("admins").where("id", deleteId).first();
    if (!userToDelete) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }

    // ❌ ADMIN cannot delete anybody
    if (myRole === "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete admins",
      });
    }

    // SUPER_ADMIN cannot delete another SUPER_ADMIN
    if (userToDelete.role === "SUPER_ADMIN") {
      return res.status(403).json({
        success: false,
        message: "You cannot delete another SUPER_ADMIN",
      });
    }

    await knex("admins").where("id", deleteId).del();

    return res.json({
      success: true,
      message: "Admin deleted successfully",
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ------------------------------stats dashboard--------------------------

// ------------------------------ DAILY + WEEKLY + MONTHLY DASHBOARD STATS --------------------------
// ------------------------------ DAILY + WEEKLY + MONTHLY DASHBOARD STATS --------------------------
export const getDashboardStats = async (req, res) => {
  try {
    // --- TOTAL COUNTS ---
    const usersCount = await knex("users").count("* as total").first() || { total: 0 };
    const blogsCount = await knex("blogs").count("* as total").first() || { total: 0 };
    const testimonialsCount = await knex("testimonials").count("* as total").first() || { total: 0 };
    const mediaCount = await knex("media").count("* as total").first() || { total: 0 };
    const audioCount = await knex("audios").count("* as total").first() || { total: 0 };
    const contactCount = await knex("contact_messages").count("* as total").first() || { total: 0 };
    const homeSectionCount = await knex("home_section").count("* as total").first() || { total: 0 };
    const activityLogsCount = await knex("activity_logs").count("* as total").first() || { total: 0 };

    // --------------------------------------------------------------------
    // 📅 DAILY STATS (last 30 days)
    // --------------------------------------------------------------------
    const dailyResult = await knex.raw(`
      SELECT 
        DATE(created_at) AS date,
        SUM(CASE WHEN type='user' THEN 1 ELSE 0 END) AS users,
        SUM(CASE WHEN type='blog' THEN 1 ELSE 0 END) AS blogs,
        SUM(CASE WHEN type='testimonial' THEN 1 ELSE 0 END) AS testimonials,
        SUM(CASE WHEN type='media' THEN 1 ELSE 0 END) AS media,
        SUM(CASE WHEN type='audio' THEN 1 ELSE 0 END) AS audios
      FROM activity_logs
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at)
      ORDER BY DATE(created_at)
    `);

    const dailyData = dailyResult[0] || [];

    // --------------------------------------------------------------------
    // 📆 WEEKLY STATS
    // --------------------------------------------------------------------
    const weeklyResult = await knex.raw(`
      SELECT 
        DAYNAME(created_at) AS name,
        SUM(CASE WHEN type='user' THEN 1 ELSE 0 END) AS users,
        SUM(CASE WHEN type='blog' THEN 1 ELSE 0 END) AS blogs,
        SUM(CASE WHEN type='testimonial' THEN 1 ELSE 0 END) AS testimonials,
        SUM(CASE WHEN type='media' THEN 1 ELSE 0 END) AS media,
        SUM(CASE WHEN type='audio' THEN 1 ELSE 0 END) AS audios
      FROM activity_logs
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DAYNAME(created_at)
      ORDER BY FIELD(
        DAYNAME(created_at),
        'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'
      )
    `);

    const weeklyData = weeklyResult[0] || [];

    // --------------------------------------------------------------------
    // 📆 MONTHLY STATS
    // --------------------------------------------------------------------
    const monthlyResult = await knex.raw(`
      SELECT 
        DATE_FORMAT(created_at,'%b') AS month,
        YEAR(created_at) AS year,
        SUM(CASE WHEN type='user' THEN 1 ELSE 0 END) AS users,
        SUM(CASE WHEN type='blog' THEN 1 ELSE 0 END) AS blogs,
        SUM(CASE WHEN type='testimonial' THEN 1 ELSE 0 END) AS testimonials,
        SUM(CASE WHEN type='media' THEN 1 ELSE 0 END) AS media,
        SUM(CASE WHEN type='audio' THEN 1 ELSE 0 END) AS audios
      FROM activity_logs
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY YEAR(created_at), MONTH(created_at)
      ORDER BY YEAR(created_at), MONTH(created_at)
    `);

    const monthlyData = monthlyResult[0] || [];

    // --------------------------------------------------------------------
    // PIE DATA
    // --------------------------------------------------------------------
    const pieData = [
      { name: "Users", value: Number(usersCount.total) },
      { name: "Blogs", value: Number(blogsCount.total) },
      { name: "Testimonials", value: Number(testimonialsCount.total) },
      { name: "Media", value: Number(mediaCount.total) },
      { name: "Audios", value: Number(audioCount.total) },
      { name: "Contacts", value: Number(contactCount.total) }
    ];

    return res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Dashboard statistics fetched successfully",
      timestamp: new Date().toISOString(),
      totals: {
        users: Number(usersCount.total),
        blogs: Number(blogsCount.total),
        testimonials: Number(testimonialsCount.total),
        media: Number(mediaCount.total),
        audios: Number(audioCount.total),
        contacts: Number(contactCount.total),
        home_sections: Number(homeSectionCount.total),
        activity_logs: Number(activityLogsCount.total)
      },
      dailyData,
      weeklyData,
      monthlyData,
      pieData
    });

  } catch (err) {
    console.log("Dashboard Error:", err);
    return res.status(500).json({
      success: false,
      statusCode: 500,
      message: "Internal Server Error — Dashboard Failed",
      timestamp: new Date().toISOString(),
      error: err.message
    });
  }
};







