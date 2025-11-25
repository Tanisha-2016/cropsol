import { useState, useEffect } from "react";
import "../../styles/table.css";

export default function AddAudio({ onClose, onSave, initialData }) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    audio: null,
    image: null,
  });

  const [errors, setErrors] = useState({});

  // For showing existing files
  const [existingAudio, setExistingAudio] = useState(initialData?.audio || null);
  const [existingImage, setExistingImage] = useState(initialData?.image || null);

  useEffect(() => {
    setExistingAudio(initialData?.audio || null);
    setExistingImage(initialData?.image || null);
    setForm({
      title: initialData?.title || "",
      audio: null,
      image: null,
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });

    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = () => {
    if (!form.title) {
      setErrors({ title: "Title is required" });
      return;
    }

    // Prepare form data
    const dataToSend = new FormData();
    dataToSend.append("title", form.title);

    if (form.audio) dataToSend.append("audio", form.audio);
    if (form.image) dataToSend.append("image", form.image);

    onSave(dataToSend, setErrors);
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
        <h2 className="addcat-title">
          {initialData ? "Edit Audio" : "Add Audio"}
        </h2>

        <label className="addcat-label">Title</label>
        <input
          className="addcat-input"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && <p style={{ color: "red" }}>{errors.title}</p>}

        <label className="addcat-label">Audio File</label>
        {existingAudio && !form.audio && (
          <p>
            Current file: <strong>{existingAudio}</strong>
          </p>
        )}
        <input
          className="addcat-input"
          name="audio"
          type="file"
          accept="audio/*"
          onChange={handleChange}
        />
        {errors.audio && <p style={{ color: "red" }}>{errors.audio}</p>}

        <label className="addcat-label">Image (Optional)</label>
        {existingImage && !form.image && (
          <img
            src={`http://localhost:5000/uploads/${existingImage}`}
            alt="Current"
            style={{ width: 80, height: 80, marginBottom: 8 }}
          />
        )}
        <input
          className="addcat-input"
          name="image"
          type="file"
          accept="image/*"
          onChange={handleChange}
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
