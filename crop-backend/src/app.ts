import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/database";
import { errorMiddleware } from "./middleware/errorHandler";
import authRoutes from "./api/auth/authRouter"
import categoryRoutes from "./api/auth/category/categoryRoutes"
import cropProductRoutes from "./api/auth/crop-product/cropProductRoutes" 
import blogRoutes from "./api/blogs/blogRouter"
import testimonialRoutes from "./api/testimonials/testimonialRouter"
import userRoutes from "./api/user/userRouter"
import mediaRoutes from "./api/media/mediaRouter";  
import audioRoutes from "./api/audio/audioRouter";  
import contactRoutes from "./api/contact/contactRouter"
import homeSectionRoutes from "./api/home-section/homeSectionRouter"
import cookieParser from "cookie-parser";
import path from "path";
import adminRoutes from "./api/auth/admin/adminRouter"

dotenv.config();
const app = express();

// Middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));


// Routes
app.use("/api", authRoutes);
app.use("/api", adminRoutes);

app.use("/api/categories", categoryRoutes);
app.use("/api/crop-products", cropProductRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/users", userRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/audio", audioRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/home", homeSectionRoutes);

app.use(errorMiddleware);

//  Database Connection
db.raw("SELECT 1")
  .then(() => console.log("✅ Database connected successfully"))
  .catch((err) => console.error("❌ Database connection failed:", err));



export default app;
