import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import AddCategory from "./AddCategories";
import DeleteModal from "../../components/DeleteModal";
import { deleteCategoryAPI } from "../../config/api";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const totalPages = Math.ceil(categories.length / perPage);
  const currentData = categories.slice((page - 1) * perPage, page * perPage);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteApi, setDeleteApi] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/categories");
    const data = await res.json();
    setCategories(data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (data) => {
    if (editItem) {
      await fetch(`http://localhost:5000/api/categories/${editItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name }),
      });
    } else {
      await fetch("http://localhost:5000/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name }),
      });
    }

    fetchData();
    setModalOpen(false);
  };
const onDeleteClick = (row) => {
  if (!row || !row.id) return;
  setEditItem(row);
  setDeleteModal(true);
};


  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Categories</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Category
        </button>
      </div>

      <div className="table-wrapper">
        <TableComponent
          columns={["id", "name", "created_at", "updated_at", "products"]}
          data={currentData}
          onEdit={(item) => {
            setEditItem(item);
            setModalOpen(true);
          }}
          onDelete={(row) => onDeleteClick(row)}
          onProductsClick={(row) => {
            console.log("Clicked Category ID:", row.id);
            navigate(`/products/${row.id}`);
          }}
          perPage={perPage}
          onPerPageChange={(value) => {
            setPerPage(value);
            setPage(1); // reset to page 1 so pagination doesn't go out of range
          }}
        />
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      <DeleteModal
  open={deleteModal}
  onClose={() => setDeleteModal(false)}
  onConfirm={async () => {
    await deleteCategoryAPI(editItem.id); // 🔥 call API.js
    fetchData();
  }}
/>

      {modalOpen && (
        <AddCategory
          initialData={editItem}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
