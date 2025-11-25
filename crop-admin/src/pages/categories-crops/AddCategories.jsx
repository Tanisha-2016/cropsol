
import { useState } from "react";
import "../../styles/table.css";

export default function AddCategory({ onClose, onSave, initialData }) {
  const [name, setName] = useState(initialData?.name || "");

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Category name is required");
      return;
    }
    onSave({ name });
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
        <h2 className="addcat-title">
          {initialData ? "Edit Category" : "Add Category"}
        </h2>

        <label className="addcat-label">Category Name</label>
        <input
          className="addcat-input"
          type="text"
          placeholder="Enter category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
