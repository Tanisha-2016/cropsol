import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`layout-wrapper ${collapsed ? "collapsed" : ""}`}>
      <Sidebar collapsed={collapsed} />

      <div className="main-content">
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
