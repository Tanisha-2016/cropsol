import { useState, useEffect } from "react";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import AddUser from "./AddUser";
import DeleteModal from "../../components/DeleteModal";
import { getUsers, createUser, updateUser, deleteUser } from "../../config/api";
import { useNavigate } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
const navigate = useNavigate();

  const totalPages = Math.ceil(users.length / perPage);
  const currentData = users.slice((page - 1) * perPage, page * perPage);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // ---------------- GET USERS ----------------
  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------- ADD / EDIT USER ----------------
  const saveUser = async (data, setErrors) => {
    try {
      if (editItem) {
        await updateUser(editItem.user_id, data);
      } else {
        await createUser(data);
      }
      fetchUsers();
      setModalOpen(false);
      setEditItem(null);
    } catch (err) {
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) {
        setErrors(backendErrors);
        return;
      }
    }
  };

  // ---------------- OPEN EDIT ----------------
  const editUser = (row) => {
    setEditItem(row);
    setModalOpen(true);
  };

  const onDeleteClick = (row) => {
    setDeleteId(row.user_id);
    setDeleteModal(true);
  };

 

  return (
    < >
      <div className="page-header">
        <div className="head-title">Users</div>
      <button
  className="new-user-btn"
  onClick={() => navigate("/users/add")}
>
  + Add User
</button>

      </div>

      <div className="table-wrapper">
        <div className="table-header-count">Total Users: {users.length}</div>

        <TableComponent
          columns={[
            { label: "Name", key: "name" },
            { label: "Email", key: "email" },
            { label: "Mobile", key: "mobile" },
            { label: "Country", key: "country" },
            { label: "Province", key: "province" },
            { label: "City/Area", key: "city" },
            { label: "Categories", key: "category_count" },
            { label: "Crop Products", key: "crop_product_count" },
            { label: "Land Size", key: "land_size" },
            { label: "Last Year Production", key: "crop_production_last_year" },
          ]}
         data={currentData}
          onEdit={editUser}
          onDelete={onDeleteClick}
          perPage={perPage}
          onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
         
        />
      </div>

        {/* <AddUser
          onClose={() => {
            setModalOpen(false);
            setEditItem(null);
          }}
          onSave={saveUser}
          initialData={editItem}
        /> */}

      <DeleteModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={async () => {
          if (!deleteId) return;
          await deleteUser(deleteId);
          fetchUsers();
          setDeleteModal(false);
        }}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </>
  );
}
