import { useEffect, useState } from "react";
import axios from "axios";
import TableComponent from "../../components/TableComponent";
import DeleteModal from "../../components/DeleteModal";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Pagination from "../../components/Pagination";
import "../../styles/table.css"

export default function AdminList() {
  const [admins, setAdmins] = useState([]);
  const [me, setMe] = useState(null);
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(admins.length / perPage);
  const currentData = admins.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    loadAdmins();
    loadMyProfile();
  }, []);

  const loadAdmins = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/list", {
        withCredentials: true,
      });
      setAdmins(res.data.admins);
    } catch (err) {
      console.log(err);
    }
  };

  const loadMyProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/profile", {
        withCredentials: true,
      });
      setMe(res.data.admin);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- DELETE ----------------
  const onDeleteClick = (row) => {
    setDeleteId(row.id);
    setDeleteModal(true);
  };

  const deleteAdmin = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete/${deleteId}`, {
        withCredentials: true,
      });

      toast.success("Admin deleted successfully!");

      loadAdmins();
      setDeleteModal(false);
    } catch (err) {
      console.log(err);
      toast.error("Failed to delete admin");
    }
  };

  const navigateHandler = () => {
    navigate("/admins/create");
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Admin Management</div>

        {me?.role === "SUPER_ADMIN" && (
          <button className="new-user-btn" onClick={navigateHandler}>
            + Create Admin
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <div className="table-header-count">Total Admins: {admins.length}</div>
        <TableComponent
          columns={[
            { label: "Name", key: "name" },
            { label: "Email", key: "email" },
            { label: "Phone", key: "phone" },
            {
              label: "Role",
              render: (row) => (
                <span
                  className={`role-badge ${
                    row.role === "SUPER_ADMIN" ? "super" : "admin"
                  }`}
                >
                  {row.role}
                </span>
              ),
            },
          ]}
          data={currentData}
          onEdit={null}
          onDelete={onDeleteClick}
          perPage={perPage}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
        />
      </div>
      <DeleteModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={deleteAdmin}
      />
      <Pagination 
  currentPage={page} 
  totalPages={totalPages} 
  onPageChange={setPage} 
/>
    </div>
  );
}
