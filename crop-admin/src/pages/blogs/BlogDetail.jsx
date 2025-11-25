import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
      setBlog(res.data.data);
    } catch (err) {
      console.log("Error fetching blog:", err);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  if (!blog) return <div className="page-content">Loading...</div>;

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Blog Details</div>

        <button className="new-user-btn" onClick={() => navigate("/blogs")}>
          ← Back to Blogs
        </button>
      </div>

      <div className="table-wrapper" style={{ padding: 20 }}>

        {/* TITLE */}
        <h2>{blog.title}</h2>
        <h4 style={{ color: "#666", marginTop: -10 }}>{blog.sub_title}</h4>

        {/* DATE + AUTHOR */}
        <p style={{ marginTop: 10, color: "#888" }}>
          <strong>Author:</strong> {blog.author} <br />
          <strong>Published:</strong>{" "}
          {blog.published_date?.slice(0, 10)}
        </p>

        {/* BANNER */}
        {blog.banner_image && (
          <img
            src={`http://localhost:5000${blog.banner_image}`}
            style={{
              width: "100%",
              maxHeight: 350,
              objectFit: "cover",
              borderRadius: 10,
              margin: "20px 0",
            }}
          />
        )}

        {/* CONTENT */}
        <div
          style={{
            padding: 20,
            background: "#fff",
            borderRadius: 10,
            marginTop: 20,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
          dangerouslySetInnerHTML={{ __html: blog.content }}
        ></div>
      </div>
    </div>
  );
}
