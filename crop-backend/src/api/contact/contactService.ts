import knex from "../../config/database";

export const saveContactMessage = async (data: any): Promise<void> => {
  await knex("contact_messages").insert({
    name: data.name,
    email: data.email,
    phone: data.phone,
    message: data.message,
  });
};

export const getAllContacts = async () => {
  return await knex("contact_messages")
    .select("*")
    .orderBy("id", "desc");
};

export const deleteContactById = async (id: number) => {
  return await knex("contact_messages")
    .where({ id })
    .del();
};
