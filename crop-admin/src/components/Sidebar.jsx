import { Link, useLocation } from "react-router-dom";
import "../App.css";
// import logo from "../assets/Cropsol-logo.png"

export default function Sidebar({ collapsed }) {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: "fa-house", link: "/" },
    { text: "Users", icon: "fa-users ", link: "/users" },
    { text: "Blogs", icon: "fa-blog", link: "/blogs" },
    { text: "Testimonials", icon: "fa-comment", link: "/testimonials" },
    { text: "Videos/Images", icon: "fa-star", link: "/media" },
    { text: "Featured Audio", icon: "fa-youtube", link: "/audio" },
    { text: "Home Section", icon: "fa-clipboard-list", link: "/home-section-video" },
    { text: "Categories", icon: "fa-clipboard-list", link: "/categories" },
    { text: "Contact Details", icon: "fa-clipboard-list", link: "/contact-details" },
    { text: "Admins", icon: "fa-clipboard-list", link: "/admins" },

  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="logo">
        <i className="fa-solid fa-layer-group"></i>
        {!collapsed && <span>Cropsol Agro</span>}
      </div>

   <ul className="menu">
  {menuItems.map((item) => (
    <li
      key={item.link}
      className={location.pathname === item.link ? "active" : ""}
    >
      <Link to={item.link} className="menu-link">
        <i className={`fa-solid ${item.icon}`}></i>
        {!collapsed && <span>{item.text}</span>}
      </Link>
    </li>
  ))}
</ul>

    </aside>
  );
}
