import knex from "../../../config/database";
import bcrypt from "bcryptjs";
import { generateToken } from "../../../utils/jwt";

// --------------------admin login--------------------------
export const adminLoginService = async (email: string, password: string) => {
  const admin = await knex("admins").where("email", email).first();

  if (!admin) throw new Error("Invalid email or password");

  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) throw new Error("Invalid email or password");

  const token = generateToken({
    id: admin.id,
    email: admin.email,
    role: admin.role,
  });

  return {
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
};

// -------------------- ADMIN LOGOUT --------------------
export const adminLogoutService = async () => {
  return { message: "Admin logged out successfully" };
};
// -------------------- ADMIN PROFILE SERVICE --------------------
export const getAdminProfileService = async (id: number) => {
  const admin = await knex("admins")
    .select("id", "name", "email", "role","profile_photo")
    .where("id", id)
    .first();

  if (!admin) {
    throw new Error("Admin not found");
  }

  return admin;
};

export const updateAdminProfileService = async (
  id: string,
  data: { name?: string; email?: string }
) => {
  return knex("admins").where("id", id).update(data);
};

// Change password service
export const changeAdminPasswordService = async (
  id: string,
  currentPassword: string,
  newPassword: string
) => {
  const admin = await knex("admins").where("id", id).first();

  if (!admin) throw new Error("Admin not found");

  const pwdMatch = await bcrypt.compare(currentPassword, admin.password);
  if (!pwdMatch) throw new Error("Incorrect current password");

  const hashed = await bcrypt.hash(newPassword, 10);

  return knex("admins").where("id", id).update({ password: hashed });
};

export const updateAdminPhotoService = async (id: string, photo: string) => {
  return knex("admins").where("id", id).update({ profile_photo: photo });
};

