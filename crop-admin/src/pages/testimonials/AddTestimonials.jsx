import { useState } from "react";
import "../../styles/table.css";

export default function AddTestimonials({ onClose, onSave, initialData }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [message, setMessage] = useState(initialData?.message || "");
  const [testimonialName, setTestimonialName] = useState(
    initialData?.testimonial_name || ""
  );

  // 🔥 NEW: Validation errors state
  const [errors, setErrors] = useState({
    title: "",
    message: "",
    testimonialName: "",
  });

  const handleSubmit = () => {
    let newErrors = {};

    if (!title.trim()) newErrors.title = "Title is required";
    if (!message.trim()) newErrors.message = "Message is required";
    if (!testimonialName.trim())
      newErrors.testimonialName = "Testimonial name is required";

    // if errors exist → set & stop submission
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // No error → Submit
    onSave({
      title,
      message,
      testimonial_name: testimonialName,
    });
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
        <h2 className="addcat-title">
          {initialData ? "Edit Testimonial" : "Add Testimonial"}
        </h2>

        {/* TITLE */}
        <label className="addcat-label">Title</label>
        <input
          className={`addcat-input ${errors.title ? "input-error" : ""}`}
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrors({ ...errors, title: "" });
          }}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}

        {/* MESSAGE */}
        <label className="addcat-label">Message</label>
        <textarea
          className={`addcat-input ${errors.message ? "input-error" : ""}`}
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors({ ...errors, message: "" });
          }}
        />
        {errors.message && <span className="error-text">{errors.message}</span>}

        {/* TESTIMONIAL NAME */}
        <label className="addcat-label">Testimonial Name</label>
        <input
          className={`addcat-input ${
            errors.testimonialName ? "input-error" : ""
          }`}
          type="text"
          value={testimonialName}
          onChange={(e) => {
            setTestimonialName(e.target.value);
            setErrors({ ...errors, testimonialName: "" });
          }}
        />
        {errors.testimonialName && (
          <span className="error-text">{errors.testimonialName}</span>
        )}

        {/* BUTTONS */}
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
