import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/table.css";
import { toast } from "react-toastify";

export default function AdminProfile() {
  const [admin, setAdmin] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  const [form, setForm] = useState({ name: "", email: "" });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const res = await axios.put(
        "http://localhost:5000/api/admin/upload-photo",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Photo updated!");
      setAdmin((prev) => ({ ...prev, profile_photo: res.data.photo }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  };

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/profile", {
          withCredentials: true,
        });
        setAdmin(res.data.admin);
        setForm({
          name: res.data.admin.name,
          email: res.data.admin.email,
        });
      } catch (error) {
        console.error("Profile fetch error:", error);
      }
    };

    fetchProfile();
  }, []);

  // Handle Update Profile
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:5000/api/admin/update-profile", form, {
        withCredentials: true,
      });

      toast.success("Profile updated successfully!");
      setEditOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  // Handle Change Password
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/admin/change-password",
        passwordForm,
        { withCredentials: true }
      );

      toast.success("Password changed successfully!");
      setPasswordOpen(false);
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Password change failed");
    }
  };

  if (!admin) return <div className="profile-loading">Loading Profile...</div>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-wrapper">
            {admin.profile_photo ? (
              <img
                src={`http://localhost:5000${admin.profile_photo}`}
                className="avatar-img"
              />
            ) : (
              <div className="avatar-circle">{admin.name.charAt(0)}</div>
            )}

            <label className="photo-upload-btn">
              <input
                type="file"
                hidden
                onChange={handlePhotoUpload}
                accept="image/*"
              />
            <i class="fa-solid fa-camera"></i>
            </label>
          </div>

          <h2 className="profile-name">{admin.name}</h2>
          <p className="profile-role">{admin.role}</p>

          <div className="profile-buttons">
            <button className="btn-edit" onClick={() => setEditOpen(true)}>
              Edit Profile
            </button>

            <button
              className="btn-password"
              onClick={() => setPasswordOpen(true)}
            >
              Change Password
            </button>
          </div>
        </div>

        <div className="profile-info">
          <h5 className="profile-title">profile details</h5>
            <div className="profile-details">
               <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{admin.name}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{admin.email}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Role:</span>
            <span className="detail-value">{admin.role}</span>
          </div>
            </div>
        </div>
      </div>

      {/* ----------- EDIT PROFILE MODAL ----------- */}
      {editOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Edit Profile</h3>
            <form onSubmit={handleUpdate}>
              <label>Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <div className="modal-actions">
                <button type="button" onClick={() => setEditOpen(false)}>
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ----------- CHANGE PASSWORD MODAL ----------- */}
      {passwordOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Change Password</h3>
            <form onSubmit={handlePasswordChange}>
              <label>Current Password</label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    currentPassword: e.target.value,
                  })
                }
              />

              <label>New Password</label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    newPassword: e.target.value,
                  })
                }
              />

              <div className="modal-actions">
                <button type="button" onClick={() => setPasswordOpen(false)}>
                  Cancel
                </button>
                <button type="submit">Change</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
