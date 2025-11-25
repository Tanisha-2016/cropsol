import React from "react";

export default function DeleteModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  const handleDelete = async () => {
    try {
      await onConfirm(); // call parent callback
      onClose();
    } catch (err) {
      // Already handled in parent API
    }
  };

  return (
    <div className="delete-modal-overlay">
      <div className="delete-modal">
        <h3>Are you sure?</h3>
        <p>This action cannot be undone.</p>
        <div className="delete-actions">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="yes-btn" onClick={handleDelete}>
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
