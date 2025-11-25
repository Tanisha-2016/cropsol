import "../App.css";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Header({ collapsed, setCollapsed }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Logout Function
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/admin/logout",
        {},
        { withCredentials: true } // cookie bhejna zaruri
      );
      toast.success("Logout successful !");

      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed");
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar-head">
      <div className="nav-left">
        <i
          className="fa-solid fa-bars"
          id="menu-toggle"
          onClick={() => setCollapsed(!collapsed)}
        ></i>

        {/* <div className="search-box">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search projects..." />
        </div> */}
      </div>

      <div className="nav-right">
        {/* <i className="fa-regular fa-bell"></i> */}
        {/* <i className="fa-regular fa-envelope"></i> */}

        {/* USER DROPDOWN */}
        <div
          ref={dropdownRef}
          className={`user-dropdown ${open ? "active" : ""}`}
        >
          <div className="user-info" onClick={() => setOpen(!open)}>
            <i className="fa-regular fa-user profile-icons"></i>
          </div>

          <ul className="dropdown-menus">
            <li
              onClick={() => {
                setOpen(false);
                navigate("/profile");
              }}
            >
              <i className="fa-solid fa-user"></i> Profile
            </li>

            {/* LOGOUT */}
            <li
              onClick={() => {
                setOpen(false);
                handleLogout(); // 🔥 LOGOUT CALL
              }}
            >
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
