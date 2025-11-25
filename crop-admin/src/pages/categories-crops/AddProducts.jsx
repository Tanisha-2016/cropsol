import { useState, useEffect } from "react";

export default function AddProducts({ initialData, onSave, onClose }) {
  const [form, setForm] = useState({
    name: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
      });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="addcat-overlay">
      <div className="addcat-modal">
         <h2 className="addcat-title">
          {initialData ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label addcat-label>Product Name</label>
          <input
           className="addcat-input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <div className="addcat-actions">
            <button type="submit" className="addcat-save-btn">
              Save
            </button>
            <button type="button"  className="addcat-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
