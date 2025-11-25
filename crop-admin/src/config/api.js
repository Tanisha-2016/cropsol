import axios from "axios";
import { toast } from "react-toastify";

export const BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// --------------------- location -----------------------
// GET all countries
export const getCountriesAPI = async () => {
  try {
    const res = await api.get("/countries");
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load countries");
    return [];
  }
};

// GET provinces by country code
export const getProvincesAPI = async (iso2) => {
  try {
    const res = await api.get(`/provinces/${iso2}`);
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load provinces");
    return [];
  }
};
// --------------------- Category -----------------------
export const getCategoriesAPI = async () => {
  try {
    const res = await api.get("/categories");
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load categories");
    return [];
  }
};

// --------------------- Crop Products -----------------------
export const getCropProductsAPI = async (categoryIds = []) => {
  try {
    let query = "";
    if (categoryIds.length) query = `?category_id=${categoryIds.join(",")}`;
    const res = await api.get(`/crop-products${query}`);
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load crop products");
    return [];
  }
};


// GET blogs by category
export const getBlogs = async (category) => {
  try {
    const res = await api.get(`/blogs?category=${category}`);
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load blogs");
    return [];
  }
};

// GET blog by ID
export const getBlogById = async (id) => {
  const res = await api.get(`/blogs/${id}`);
  return res.data.data;
};

// CREATE blog
export const createBlog = async (formData) => {
  const res = await api.post("/blogs", formData, { headers: { "Content-Type": "multipart/form-data" } });
  toast.success("Blog created successfully!");
  return res.data;
};

// UPDATE blog
export const updateBlog = async (id, formData) => {
  const res = await api.put(`/blogs/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
  toast.success("Blog updated successfully!");
  return res.data;
};

// DELETE blog
export const deleteBlog = async (id) => {
  const res = await api.delete(`/blogs/${id}`);
  toast.success("Blog deleted successfully!");
  return res.data;
};

// ---------------------users-----------------------
// GET all users
export const getUsers = async () => {
  try {
    const res = await api.get("/users");
    return res.data.data || [];
  } catch (err) {
    toast.error("Failed to load users");
    return [];
  }
};

// CREATE user
export const createUser = async (data) => {
  try {
    const res = await api.post("/users", data);
    console.log("Create user API response:", res.data);
    toast.success("User created successfully!");
    return res.data; // <-- include .data.user_id if front-end needs it
  } catch (err) {
    console.error("Create user API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to create user");
    throw err;
  }
};

export const updateUser = async (id, data) => {
  try {
    const res = await api.put(`/users/${id}`, data);
    console.log("Update user API response:", res.data);
    toast.success("User updated successfully!");
    return res.data;
  } catch (err) {
    console.error("Update user API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to update user");
    throw err;
  }
};


// DELETE user
export const deleteUser = async (id) => {
  try {
    const res = await api.delete(`/users/${id}`);
    toast.success("User deleted successfully!");
    return res.data;
  } catch (err) {
    console.error("Delete user API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to delete user");
    throw err;
  }
};


// --------------------- Media -----------------------
export const deleteMedia = async (id) => {
  try {
    const res = await api.delete(`/media/${id}`);
    toast.success("Media deleted successfully!");
    return res.data;
  } catch (err) {
    console.error("Media delete API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to delete media");
    throw err;
  }
};

// --------------------- Audio -----------------------
export const deleteAudioAPI = async (id) => {
  try {
    const res = await api.delete(`/audio/${id}`);
    toast.success("Audio deleted successfully!");
    return res.data;
  } catch (err) {
    console.error("Audio delete API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to delete audio");
    throw err;
  }
};

// DELETE Category
export const deleteCategoryAPI = async (id) => {
  try {
    const res = await api.delete(`/categories/${id}`);
    toast.success("Category deleted successfully!");
    return res.data;
  } catch (err) {
    console.error("Category delete API error:", err.response?.data || err.message);
    toast.error(err.response?.data?.message || "Failed to delete category");
    throw err;
  }
};
// --------------------- Testimonials -----------------------
export const deleteTestimonialAPI = async (id) => {
  try {
    const res = await api.delete(`/testimonials/${id}`);
    toast.success("Testimonial deleted successfully!");
    return res.data;
  } catch (err) {
    console.error(
      "Testimonial delete API error:",
      err.response?.data || err.message
    );
    toast.error(err.response?.data?.message || "Failed to delete testimonial");
    throw err;
  }
};

export default api;
