import { useState, useEffect } from "react";
import "../../styles/table.css";

export default function AddMedia({ onClose, onSave, initialData }) {
  const [file, setFile] = useState(null);
  const [type, setType] = useState(initialData?.type || "image");
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [preview, setPreview] = useState(initialData?.url || "");

  const isEdit = Boolean(initialData);

  const handleSubmit = () => {
    const form = new FormData();

    if (!isEdit && !file) {
      alert("Select a file!");
      return;
    }

    if (file) form.append("file", file); // optional new file

    form.append("type", type);
    form.append("title", title);
    form.append("description", description);
    form.append("category", category);

    onSave(form);
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
        <h2 className="addcat-title">{isEdit ? "Edit Media" : "Add Media"}</h2>

        <label className="addcat-label">{isEdit ? "Replace File (optional)" : "Upload File"}</label>
        <input
          className="addcat-input"
          type="file"
          accept="image/*,video/*"
          onChange={(e) => {
            const f = e.target.files[0];
            setFile(f);
            setPreview(URL.createObjectURL(f));
            setType(f.type.startsWith("video") ? "video" : "image");
          }}
        />

        {preview && (
          <div className="preview-box" style={{ margin: "10px 0" }}>
            {type === "video" ? (
              <video src={preview.startsWith("/") ? `http://localhost:5000${preview}` : preview} height={200} controls />
            ) : (
              <img src={preview.startsWith("/") ? `http://localhost:5000${preview}` : preview} height={200} />
            )}
          </div>
        )}

        <label className="addcat-label">Title</label>
        <input
          className="addcat-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="addcat-label">Description</label>
        <textarea
          className="addcat-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <label className="addcat-label">Category</label>
        <input
          className="addcat-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <div className="addcat-actions">
          <button className="addcat-cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="addcat-save-btn" onClick={handleSubmit}>
            {isEdit ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
