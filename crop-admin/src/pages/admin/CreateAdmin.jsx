import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/Admin.css";
import "../../styles/table.css";
import { useNavigate } from "react-router-dom";

export default function CreateAdmin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // 🔒 SUPER ADMIN CHECK
  useEffect(() => {
    const check = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/profile", {
          withCredentials: true,
        });

        if (res.data.admin.role !== "SUPER_ADMIN") {
          alert("Access denied! Only SUPER_ADMIN can create admins.");
          navigate("/admins");
        }
      } catch {
        navigate("/login");
      }
    };

    check();
  }, []);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axios.post(
        "http://localhost:5000/api/admin/create",
        { ...form, role: "ADMIN" }, // SUPER_ADMIN always creates ADMIN
        { withCredentials: true }
      );

      alert("Admin created successfully!");
      navigate("/admins");
    } catch (err) {
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) setErrors(backendErrors);
    }

    setLoading(false);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Create Admin</div>
        <button className="new-user-btn" onClick={() => navigate("/admins")}>
          ← Back to List
        </button>
      </div>

      <div className="table-wrapper" style={{ padding: 20 }}>
        <form className="two-column-form" onSubmit={submitHandler}>

          {/* Name */}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="name"
              placeholder="Enter User Name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email-id"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter Phone"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="error-text">{errors.phone}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <div className="form-footer">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Creating..." : "Create Admin"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
