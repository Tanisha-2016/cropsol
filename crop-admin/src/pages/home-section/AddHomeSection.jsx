import { useState } from "react";
import "../../styles/table.css";

export default function AddHomeSection({ onClose, onSave, initialData }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");

  const [bannerImage, setBannerImage] = useState(null);
  const [video, setVideo] = useState(null);

  const handleSubmit = () => {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);

    if (bannerImage) formData.append("home_banner_image", bannerImage);
    if (video) formData.append("home_video", video);

    onSave(formData);
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
        <h2 className="addcat-title">
          {initialData ? "Edit Home Section" : "Add Home Section"}
        </h2>

        {/* Title */}
        <label className="addcat-label">Title</label>
        <input
          className="addcat-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Description */}
        <label className="addcat-label">Description</label>
        <textarea
          className="addcat-input"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Banner Image */}
        <label className="addcat-label">Banner Image</label>
        <input
          className="addcat-input"
          type="file"
          accept="image/*"
          onChange={(e) => setBannerImage(e.target.files[0])}
        />

        {/* Video File */}
        <label className="addcat-label">Home Video</label>
        <input
          className="addcat-input"
          type="file"
          accept="video/*"
          onChange={(e) => setVideo(e.target.files[0])}
        />

        <div className="addcat-actions">
          <button className="addcat-cancel-btn" onClick={onClose}>
            Cancel
          </button>

          <button className="addcat-save-btn" onClick={handleSubmit}>
            {initialData ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
