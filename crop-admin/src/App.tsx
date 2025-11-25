import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Blogs from "./pages/blogs/Blogs";
import AddBlogs from "./pages/blogs/AddBlogs";
import BlogDetail from "./pages/blogs/BlogDetail";
import Testimonials from "./pages/testimonials/Testimonials";
import Users from "./pages/user/Users";
import Categories from "./pages/categories-crops/Categories";
import CropProducts from "./pages/categories-crops/CropProducts";
import Login from "./pages/login/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Media from "./pages/media/Media";
import Audio from "./pages/audio/Audio";
import Contact from "./pages/user/Contact";
import HomeSection from "./pages/home-section/HomeSection"
import AddUser from "./pages/user/AddUser"

import AdminProfile from "./pages/user/Profile"
import AdminList from "./pages/admin/AdminList"
import CreateAdmin from "./pages/admin/CreateAdmin"

export default function App() {
  return (
    <AdminAuthProvider>
      <style>
        {`
          .Toastify__toast-container {
            z-index: 999999 !important;
          }
        `}
      </style>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />

          {/* Blogs */}
          <Route path="blogs" element={<Blogs />} />
          <Route path="/blogs/view/:id" element={<BlogDetail />} />
          <Route path="/blogs/add" element={<AddBlogs />} />
          <Route path="/blogs/edit/:id" element={<AddBlogs />} />

          <Route path="testimonials" element={<Testimonials />} />
          <Route path="users" element={<Users />} />
          <Route path="/users/add" element={<AddUser />} />

          <Route path="profile" element={<AdminProfile />} />

          <Route path="categories" element={<Categories />} />
          <Route path="products/:categoryId" element={<CropProducts />} />
          <Route path="media" element={<Media />} />
          <Route path="audio" element={<Audio />} />
          <Route path="contact-details" element={<Contact />} />
          <Route path="home-section-video" element={<HomeSection />} />

         <Route path="admins" element={<AdminList />} />
<Route path="admins/create" element={<CreateAdmin />} />


        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
