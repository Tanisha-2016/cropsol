import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { createBlog, updateBlog, getBlogById } from "../../config/api";

export default function AddBlogPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [content, setContent] = useState("");
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState("");
  const [publishedDate, setPublishedDate] = useState("");
  const [category, setCategory] = useState("featured");

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};
    if (!title.trim()) temp.title = "Title is required";
    if (!subTitle.trim()) temp.subTitle = "Subtitle is required";
    if (!publishedDate) temp.publishedDate = "Date is required";
    if (!content.trim()) temp.content = "Content cannot be empty";
    if (!id && !bannerFile) temp.banner = "Banner image is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // Fetch existing blog for edit
  const fetchBlog = async () => {
    try {
      const data = await getBlogById(id);
      setTitle(data.title);
      setSubTitle(data.sub_title);
      setContent(data.content);
      setCategory(data.category);
      setPublishedDate(data.published_date?.slice(0, 10));
      setBannerPreview(data.banner_image);
    } catch {
      toast.error("Failed to load blog");
    }
  };

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const handleSubmit = async () => {
    if (!validate()) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("sub_title", subTitle);
    formData.append("content", content);
    formData.append("published_date", publishedDate);
    formData.append("category", category);
    if (bannerFile) formData.append("banner_image", bannerFile);

    try {
      if (id) await updateBlog(id, formData);
      else await createBlog(formData);

      navigate("/blogs");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">{id ? "Edit Blog" : "Add Blog"}</div>
        <button className="new-user-btn" onClick={() => navigate("/blogs")}>
          ← Back to Blogs
        </button>
      </div>

      <div className="table-wrapper" style={{ padding: 20 }}>
        <label className="addcat-label">Title</label>
        <input
          className="addcat-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <p className="error-text">{errors.title}</p>}

        <label className="addcat-label">Sub Title</label>
        <input
          className="addcat-input"
          value={subTitle}
          onChange={(e) => setSubTitle(e.target.value)}
        />
        {errors.subTitle && <p className="error-text">{errors.subTitle}</p>}

        <label className="addcat-label">Banner Image</label>
        <input
          type="file"
          className="addcat-input"
          accept="image/*"
          onChange={(e) => {
            setBannerFile(e.target.files[0]);
            setBannerPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />
        {errors.banner && <p className="error-text">{errors.banner}</p>}
        {bannerPreview && (
          <img
            src={
              bannerFile
                ? bannerPreview
                : "http://localhost:5000" + bannerPreview
            }
            width={180}
            height={120}
            style={{
              borderRadius: 10,
              marginTop: 5,
              marginBottom: 5,
              display: "block",
            }}
          />
        )}

        <label className="addcat-label mt-4">Category</label>
        <select
          className="addcat-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="trending">Trending</option>
        </select>

        <label className="addcat-label">Published Date</label>
        <input
          type="date"
          className="addcat-input"
          value={publishedDate}
          onChange={(e) => setPublishedDate(e.target.value)}
        />
        {errors.publishedDate && (
          <p className="error-text">{errors.publishedDate}</p>
        )}

        <label className="addcat-label">Content</label>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          style={{ height: 200, marginBottom: 60 }}
        />
        {errors.content && <p className="error-text">{errors.content}</p>}

        <button
          className="new-user-btn"
          onClick={handleSubmit}
          style={{ marginTop: 20 }}
        >
          {id ? "Update Blog" : "Create Blog"}
        </button>
      </div>
    </div>
  );
}
