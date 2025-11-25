import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import AddProducts from "./AddProducts";
import "../../styles/table.css";

export default function CropProducts() {
 const { categoryId } = useParams();
const categoryID = Number(categoryId || 0);


  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [noProductMsg, setNoProductMsg] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

const fetchProducts = async () => {
  if (!categoryID) {
    setNoProductMsg("Invalid Category ID");
    return;
  }

  const url = `http://localhost:5000/api/crop-products?category_id=${categoryID}`;

  const res = await fetch(url);
  const json = await res.json();

  if (!json.success) {
    setNoProductMsg(json.message || "Something went wrong");
    setProducts([]);
    return;
  }

  if (json.data.length === 0) {
    setNoProductMsg("No products found in this category");
  } else {
    setNoProductMsg("");
  }

  setProducts(json.data);
};



  useEffect(() => {
    fetchProducts();
  }, [categoryId]);

  const paginatedData = products.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // ⬇ FIXED category_id always passed as Number
  const handleSave = async (data) => {
    if (editItem) {
      await fetch(`http://localhost:5000/api/crop-products/${editItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          category_id: categoryID,
        }),
      });
    } else {
      await fetch("http://localhost:5000/api/crop-products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          category_id: categoryID,
        }),
      });
    }

    fetchProducts();
    setModalOpen(false);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/crop-products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Crop Products</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Product
        </button>
      </div>

      <div className="table-wrapper">
        {noProductMsg && (
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              color: "red",
              fontSize: "18px",
            }}
          >
            {noProductMsg}
          </div>
        )}

        <TableComponent
          columns={["id", "name", "created_at", "updated_at"]}
          data={paginatedData}
          onEdit={(item) => {
            setEditItem(item);
            setModalOpen(true);
          }}
          onDelete={(row) => handleDelete(row.id)}
        />
      </div>

      {/* FIXED PAGINATION PROPS */}
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(products.length / perPage)}
        onPageChange={setCurrentPage}
      />

      {modalOpen && (
        <AddProducts
          initialData={editItem}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
