import "../App.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#ff6a00", "#0072ff", "#00c9a7", "#ff006a", "#9c27b0"];

  // ---------------------------
  // 🔥 Fetch Dashboard API
  // ---------------------------
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard-stats", {
        withCredentials: true, // JWT cookie
      });

      setStats(res.data);
      setLoading(false);
    } catch (error) {
      console.log("Dashboard API Error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <h3>Loading dashboard...</h3>;

  const weeklyData = stats.weeklyData;
  const monthlyData = stats.monthlyData;
  const pieData = stats.pieData;
  const totals = stats.totals;

  return (
    <div className="page-content dashboard-page">
      <h2>Dashboard Overview</h2>

      {/* TOP CARDS */}
      <div className="cards">
        <div className="card-d">
          <h4>Total Users</h4>
          <h3>{totals.users}</h3>
          <p>Users Count</p>
        </div>

        <div className="card-d">
          <h4>Total Blogs</h4>
          <h3>{totals.blogs}</h3>
          <p>Published Blogs</p>
        </div>

        <div className="card-d">
          <h4>Total Testimonials</h4>
          <h3>{totals.testimonials}</h3>
          <p>Customer Feedback</p>
        </div>

        <div className="card-d">
          <h4>Total Media</h4>
          <h3>{totals.media}</h3>
          <p>Images + Videos</p>
        </div>
      </div>

      {/* GRAPHS SECTION */}
      <div className="charts-grid">
        {/* Line Chart - Weekly Stats */}
        <div className="chart-card">
          <h3>Weekly Activity (Users / Blogs / Testimonials)</h3>

          <LineChart width={500} height={280} data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="users"
              stroke="#ff6a00"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="blogs"
              stroke="#0072ff"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="testimonials"
              stroke="#00c9a7"
              strokeWidth={3}
            />
          </LineChart>
        </div>

        {/* Bar Chart - Monthly Stats */}
        <div className="chart-card">
          <h3>Monthly Reports</h3>

          <BarChart width={500} height={280} data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#ff006a" />
            <Bar dataKey="blogs" fill="#0072ff" />
          </BarChart>
        </div>

        {/* Pie Chart */}
        <div className="chart-card pie-center">
          <h3>Overall Content Distribution</h3>

          <PieChart width={600} height={350}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={120}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
