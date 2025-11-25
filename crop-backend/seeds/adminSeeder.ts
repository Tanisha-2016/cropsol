// import { Knex } from "knex";
// import bcrypt from "bcryptjs";

// export async function seed(knex: Knex): Promise<void> {
//   await knex("admins").del();

//   const hashedPassword = await bcrypt.hash("Admin@123", 10);

//   await knex("admins").insert([
//     {
//       id: knex.raw("UUID()"),
//       name: "Super Admin",
//       email: "admin@example.com",
//       password: hashedPassword,
//       role: "SUPER_ADMIN",
//       status: "ACTIVE",
//     },
//   ]);

//   console.log("✅ Admin seeder ran successfully");
// }

import { Knex } from "knex";
import bcrypt from "bcryptjs";

export async function seed(knex: Knex): Promise<void> {
  await knex("admins").del();

  const hashedPassword = await bcrypt.hash("Admin@123", 10);
  console.log("Generated Hash:", hashedPassword);

  await knex("admins").insert([
    {
      id: knex.raw("UUID()"),
      name: "Super Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "SUPER_ADMIN",
      status: "ACTIVE",
    },
  ]);

  console.log("✅ Admin seeder ran successfully");
}
