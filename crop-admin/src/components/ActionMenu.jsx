import { useState, useRef, useEffect } from "react";
import "../styles/table.css";

export default function ActionMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  const toggleMenu = () => setOpen(!open);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <div className="action-menu" ref={menuRef}>
      <i className="fas fa-ellipsis-v three-dots" onClick={toggleMenu}></i>

      {open && (
        <div className="action-dropdown">

          {/* EDIT only if onEdit is a valid function */}
          {onEdit && typeof onEdit === "function" && (
            <div onClick={onEdit}>
              <i className="fas fa-edit"></i> Edit
            </div>
          )}

          <div onClick={onDelete}>
            <i className="fas fa-trash"></i> Delete
          </div>
        </div>
      )}
    </div>
  );
}
