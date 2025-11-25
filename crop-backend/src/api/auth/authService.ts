import knex from "../../config/database";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { comparePassword } from "../../utils/password";
import { generateToken } from "../../utils/jwt";
import { sendOtpEmail } from "../../utils/mailer";

// Generate random OTP
const generateOtp = () => Math.floor(10000 + Math.random() * 90000).toString();

// ---------------- REGISTER USER ----------------

export const registerUser = async (data: any) => {
  try {
    // Ensure array always
    data.category = Array.isArray(data.category)
      ? data.category
      : [data.category];
    data.crop_product = Array.isArray(data.crop_product)
      ? data.crop_product
      : [data.crop_product];

    // Check email
    const emailExists = await knex("users").where("email", data.email).first();
    if (emailExists) throw { statusCode: 400, message: "Email already exists" };

    // Check mobile
    const mobileExists = await knex("users")
      .where("mobile", data.mobile)
      .first();
    if (mobileExists)
      throw { statusCode: 400, message: "Mobile number already exists" };

    const hashedPass = await bcrypt.hash(data.password, 10);

    const otp = generateOtp();
    const expiry = new Date(Date.now() + 5 * 60 * 1000);

    // Insert user
    await knex("users").insert({
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      password: hashedPass,
      country: data.country,
      province: data.province,
      city: data.city,
      land_size: data.land_size,
      crop_production_last_year: data.crop_production_last_year,
      otp,
      otp_expiry: expiry,
      is_verified: false,
    });

    // Get last inserted ID
    const [lastId] = await knex.raw("SELECT LAST_INSERT_ID() as id");
    const user_id = lastId[0].id;

    // Insert categories
    const categoryRows = data.category.map((catId: number) => ({
      user_id,
      category_id: catId,
    }));
    await knex("user_categories").insert(categoryRows);

    // Insert crop products
    const productRows = data.crop_product.map((pId: number) => ({
      user_id,
      crop_product_id: pId,
    }));
    await knex("user_crop_products").insert(productRows);

    // Send OTP email
    await sendOtpEmail(data.email, otp);

    return { user_id, otp };
  } catch (err: any) {
    throw err;
  }
};

// ---------------- VALIDATE OTP ----------------

export const validateOtpService = async (user_id: number, otp: string) => {
  // find by id not by user_id
  const user = await knex("users").where({ id: user_id }).first();

  if (!user) throw new Error("User not found");
  if (user.otp !== otp) throw new Error("Invalid OTP");

  // Check expiry
  if (new Date(user.otp_expiry) < new Date()) {
    throw new Error("OTP expired");
  }

  // Verify user
  await knex("users")
    .update({
      otp: null,
      otp_expiry: null,
      is_verified: true,
    })
    .where({ id: user_id });

  return true;
};

// ---------------- RESEND OTP ----------------
export const resendOtpService = async (user_id: number) => {
  const otp = generateOtp();
  const expiry = new Date(Date.now() + 5 * 60 * 1000);

  const updated = await knex("users")
    .update({ otp, otp_expiry: expiry })
    .where({ id: user_id }); // <-- FIX HERE

  if (!updated) throw new Error("User not found");

  return otp;
};

// ---------------- LOGIN USER ----------------

export const loginUserService = async (email: string, password: string) => {
  const user = await knex("users").where("email", email).first();

  if (!user) throw new Error("Invalid email or password");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid email or password");

  if (!user.is_verified) {
    throw new Error("Please verify OTP before login");
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      country: user.country,
      province: user.province,
      city: user.city,
      land_size: user.land_size,
      crop_production_last_year: user.crop_production_last_year,
    },
  };
};

// --------------------------------------------------
export const updateProfileService = async (user_id: string, data: any) => {
  try {
    // Check if user exists
    const user = await knex("users").where({ user_id }).first();
    if (!user) throw new Error("User not found");

    const updateData: any = {
      name: data.name,
      mobile: data.mobile,
      country: data.country,
      province: data.province,
      city: data.city,
      category: data.category,
      crop_product: data.crop_product,
      land_size: data.land_size,
      crop_production_last_year: data.crop_production_last_year,
      updated_at: new Date(),
    };

    // Email change allowed, but check duplicate
    if (data.email && data.email !== user.email) {
      const emailExists = await knex("users")
        .where("email", data.email)
        .first();

      if (emailExists) throw new Error("Email already in use");
      updateData.email = data.email;
    }

    // Update user
    await knex("users").update(updateData).where({ user_id });

    // Return updated user
    const updatedUser = await knex("users")
      .where({ user_id })
      .first()
      .select(
        "user_id",
        "name",
        "email",
        "mobile",
        "country",
        "province",
        "city",
        "category",
        "crop_product",
        "land_size",
        "crop_production_last_year"
      );

    return updatedUser;
  } catch (err) {
    throw err;
  }
};

// ----------------------- LOGOUT USER -------------------------------------------
export const userLogoutService = async () => {
  // JWT invalidate nahi hota, bas frontend se remove hoga.
  return { message: "User logged out successfully" };
};

// ---------------- FORGOT PASSWORD ----------------

export const forgotPasswordService = async (email: string) => {
  const user = await knex("users").where("email", email).first();

  if (!user) throw new Error("Email not found");

  const otp = generateOtp();
  const expiry = new Date(Date.now() + 5 * 60 * 1000);

  await knex("users").update({ otp, otp_expiry: expiry }).where("email", email);

  await sendOtpEmail(email, otp);

  return { id: user.id, otp };
};

// --------------- VERIFY FORGOT OTP ----------------

export const verifyForgotOtpService = async (id: number, otp: string) => {
  const user = await knex("users").where({ id }).first();

  if (!user) throw new Error("User not found");
  if (user.otp !== otp) throw new Error("Invalid OTP");
  if (new Date(user.otp_expiry) < new Date()) throw new Error("OTP expired");

  await knex("users").update({ otp: null, otp_expiry: null }).where({ id });

  return true;
};

// ---------------- RESET PASSWORD ----------------

export const resetPasswordService = async (
  id: number,
  new_password: string
) => {
  const user = await knex("users").where({ id }).first();

  if (!user) throw new Error("User not found");

  const hashed = await bcrypt.hash(new_password, 10);

  await knex("users")
    .update({ password: hashed, updated_at: new Date() })
    .where({ id });

  return true;
};



