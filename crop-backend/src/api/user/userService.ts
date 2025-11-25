// import knex from "../../config/database";
// import bcrypt from "bcryptjs";
// import { logActivity } from "../../common/helpers/activityLogger";


// // ---------------- CREATE USER ----------------
// export const createUserService = async (data: any) => {
//   try {
//     const emailExists = await knex("users").where("email", data.email).first();
//     if (emailExists) throw { statusCode: 400, message: "Email already exists" };

//     const mobileExists = await knex("users").where("mobile", data.mobile).first();
//     if (mobileExists) throw { statusCode: 400, message: "Mobile number already exists" };

//     const hashedPass = await bcrypt.hash(data.password, 10);

//     // Normalize category and crop_product to arrays
//     const categoryArray = Array.isArray(data.category) ? data.category : data.category ? [data.category] : [];
//     const cropArray = Array.isArray(data.crop_product) ? data.crop_product : data.crop_product ? [data.crop_product] : [];

//     // Insert main user and get inserted ID
//     const [user_id] = await knex("users")
//       .insert({
//         name: data.name,
//         email: data.email,
//         mobile: data.mobile,
//         password: hashedPass,
//         country: data.country,
//         province: data.province,
//         city: data.city,
//         land_size: data.land_size,
//         crop_production_last_year: data.crop_production_last_year,
//         is_verified: 1,
//       })
//       .returning("id"); 

//       await logActivity("user", user_id);

//     // Insert categories
//     if (categoryArray.length) {
//       const categories = categoryArray.map((catId: number) => ({
//         user_id,
//         category_id: catId,
//       }));
//       await knex("user_categories").insert(categories);
//     }

//     // Insert crop products
//     if (cropArray.length) {
//       const crops = cropArray.map((cropId: number) => ({
//         user_id,
//         crop_product_id: cropId,
//       }));
//       await knex("user_crop_products").insert(crops);
//     }

//     return { user_id };
//   } catch (err: any) {
//     const e: any = new Error(err.sqlMessage || err.message || "Failed to create user");
//     e.statusCode = err.statusCode || 500;
//     throw e;
//   }
// };


// // ---------------- GET ALL USERS ----------------
// export const getAllUsersService = async () => {
//   try {
//     const result = await knex("users as u")
//       .leftJoin("user_categories as uc", "u.id", "uc.user_id")
//       .leftJoin("categories as c", "uc.category_id", "c.id")
//       .leftJoin("user_crop_products as up", "u.id", "up.user_id")
//       .leftJoin("crop_products as cp", "up.crop_product_id", "cp.id")
//       .select(
//         "u.id as user_id",
//         "u.name",
//         "u.email",
//         "u.mobile",
//         "u.country",
//         "u.province",
//         "u.city",
//         "u.land_size",
//         "u.crop_production_last_year",
//         knex.raw("COUNT(DISTINCT c.id) as category_count"),
//         knex.raw("COUNT(DISTINCT cp.id) as crop_product_count")
//       )
//       .groupBy("u.id")
//       .orderBy("u.created_at", "desc");

//     return result;
//   } catch (err: any) {
//     throw new Error(err.sqlMessage || "Failed to fetch users");
//   }
// };

// // ---------------- GET USER BY ID ----------------
// export const getUserByIdService = async (id: string) => {
//   try {
//     const user = await knex("users").where({ id }).first();
//     if (!user) throw new Error("User not found");
//     return user;
//   } catch (err: any) {
//     throw new Error(err.sqlMessage || err.message);
//   }
// };

// // ---------------- UPDATE USER ----------------
// export const updateUserService = async (id: string, data: any) => {
//   try {
//     // Only pick columns that exist in users table
//     const updateData: any = {
//       name: data.name,
//       email: data.email,
//       mobile: data.mobile,
//       country: data.country,
//       province: data.province,
//       city: data.city,
//       land_size: data.land_size,
//       crop_production_last_year: data.crop_production_last_year,
//     };

//     if (data.password) {
//       updateData.password = await bcrypt.hash(data.password, 10);
//     }

//     const updated = await knex("users").where({ id }).update(updateData);
//     if (!updated) throw new Error("User not found");
//      await logActivity("user", Number(id));


//     // Handle categories
//     if (data.category) {
//       const categoryArray = Array.isArray(data.category) ? data.category : [data.category];

//       // Remove existing categories
//       await knex("user_categories").where({ user_id: id }).del();

//       // Insert new categories
//       const categories = categoryArray.map((catId: any) => ({ user_id: id, category_id: catId }));
//       await knex("user_categories").insert(categories);
//     }

//     // Handle crop products
//     if (data.crop_product) {
//       const cropArray = Array.isArray(data.crop_product) ? data.crop_product : [data.crop_product];

//       // Remove existing crop products
//       await knex("user_crop_products").where({ user_id: id }).del();

//       // Insert new crop products
//       const crops = cropArray.map((cropId: any) => ({ user_id: id, crop_product_id: cropId }));
//       await knex("user_crop_products").insert(crops);
//     }

//     return true;
//   } catch (err: any) {
//     throw new Error(err.sqlMessage || err.message);
//   }
// };


// // ---------------- DELETE USER ----------------
// export const deleteUserService = async (id: string) => {
//   try {
//     console.log("Inside deleteUserService, id:", id);  // <-- LOG SERVICE ID

//     const deleted = await knex("users").where({ id }).del();
//     console.log("Rows deleted:", deleted);             // <-- LOG HOW MANY ROWS

//     if (!deleted) throw new Error("User not found");
//     await logActivity("user", Number(id));

//     return true;
//   } catch (err: any) {
//     console.error("Service delete error:", err.message); // <-- LOG ERROR
//     throw new Error(err.sqlMessage || err.message);
//   }
// };


import knex from "../../config/database";
import bcrypt from "bcryptjs";
import { logActivity } from "../../common/helpers/activityLogger";


// ---------------- CREATE USER ----------------
export const createUserService = async (data: any) => {
  try {
    const emailExists = await knex("users").where("email", data.email).first();
    if (emailExists) throw { statusCode: 400, message: "Email already exists" };

    const mobileExists = await knex("users").where("mobile", data.mobile).first();
    if (mobileExists) throw { statusCode: 400, message: "Mobile number already exists" };

    const hashedPass = await bcrypt.hash(data.password, 10);

    // Convert strings into arrays
    const categoryArray = Array.isArray(data.category) ? data.category : data.category ? [data.category] : [];
    const cropArray = Array.isArray(data.crop_product) ? data.crop_product : data.crop_product ? [data.crop_product] : [];

    // Insert user
    const [user_id] = await knex("users")
      .insert({
        name: data.name,
        email: data.email,
        mobile: data.mobile,
        password: hashedPass,
        country: data.country,
        province: data.province,
        city: data.city,
        land_size: data.land_size,
        crop_production_last_year: data.crop_production_last_year,
        is_verified: 1,
      })
      .returning("id");

    await logActivity("user_created", user_id);

    // Insert categories
    if (categoryArray.length) {
      const categories = categoryArray.map((catId: number) => ({
        user_id,
        category_id: catId,
      }));
      await knex("user_categories").insert(categories);
    }

    // Insert crop products
    if (cropArray.length) {
      const crops = cropArray.map((cropId: number) => ({
        user_id,
        crop_product_id: cropId,
      }));
      await knex("user_crop_products").insert(crops);
    }

    return { user_id };
  } catch (err: any) {
    const e: any = new Error(err.sqlMessage || err.message || "Failed to create user");
    e.statusCode = err.statusCode || 500;
    throw e;
  }
};



// ---------------- GET ALL USERS ----------------
export const getAllUsersService = async () => {
  try {
    const result = await knex("users as u")
      .leftJoin("user_categories as uc", "u.id", "uc.user_id")
      .leftJoin("categories as c", "uc.category_id", "c.id")
      .leftJoin("user_crop_products as up", "u.id", "up.user_id")
      .leftJoin("crop_products as cp", "up.crop_product_id", "cp.id")
      .select(
        "u.id as user_id",
        "u.name",
        "u.email",
        "u.mobile",
        "u.country",
        "u.province",
        "u.city",
        "u.land_size",
        "u.crop_production_last_year",
        knex.raw("COUNT(DISTINCT c.id) as category_count"),
        knex.raw("COUNT(DISTINCT cp.id) as crop_product_count")
      )
      .groupBy("u.id")
      .orderBy("u.created_at", "desc");

    await logActivity("user_list_viewed", null);

    return result;
  } catch (err: any) {
    throw new Error(err.sqlMessage || "Failed to fetch users");
  }
};



// ---------------- GET USER BY ID ----------------
export const getUserByIdService = async (id: string) => {
  try {
    const user = await knex("users").where({ id }).first();

    if (!user) throw new Error("User not found");

    await logActivity("user_viewed", id);

    return user;
  } catch (err: any) {
    throw new Error(err.sqlMessage || err.message);
  }
};



// ---------------- UPDATE USER ----------------
export const updateUserService = async (id: string, data: any) => {
  try {
    const updateData: any = {
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      country: data.country,
      province: data.province,
      city: data.city,
      land_size: data.land_size,
      crop_production_last_year: data.crop_production_last_year,
    };

    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    const updated = await knex("users").where({ id }).update(updateData);
    if (!updated) throw new Error("User not found");

    await logActivity("user_updated", id);

    // Update Categories
    if (data.category) {
      const categoryArray = Array.isArray(data.category) ? data.category : [data.category];

      await knex("user_categories").where({ user_id: id }).del();

      const categories = categoryArray.map((catId: any) => ({ user_id: id, category_id: catId }));
      await knex("user_categories").insert(categories);
    }

    // Update Crops
    if (data.crop_product) {
      const cropArray = Array.isArray(data.crop_product) ? data.crop_product : [data.crop_product];

      await knex("user_crop_products").where({ user_id: id }).del();

      const crops = cropArray.map((cropId: any) => ({ user_id: id, crop_product_id: cropId }));
      await knex("user_crop_products").insert(crops);
    }

    return true;
  } catch (err: any) {
    throw new Error(err.sqlMessage || err.message);
  }
};



// ---------------- DELETE USER ----------------
export const deleteUserService = async (id: string) => {
  try {
    const deleted = await knex("users").where({ id }).del();

    if (!deleted) throw new Error("User not found");

    await logActivity("user_deleted", id);

    return true;
  } catch (err: any) {
    throw new Error(err.sqlMessage || err.message);
  }
};


