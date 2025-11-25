import { useEffect, useState } from "react";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import AddTestimonials from "./AddTestimonials";
import axios from "axios";
import { toast } from "react-toastify";
import DeleteModal from "../../components/DeleteModal";
import { deleteTestimonialAPI } from "../../config/api";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 6;

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteApi, setDeleteApi] = useState("");

  // ---------------- GET TESTIMONIALS ----------------
  const fetchTestimonials = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/testimonials", {
        withCredentials: true,
      });

      setTestimonials(res.data.data || []);
    } catch (err) {
      console.error("Error fetching testimonials:", err);
      setTestimonials([]);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  // ---------------- ADD / EDIT TESTIMONIAL ----------------
  const saveTestimonial = async (data) => {
    try {
      if (editItem) {
        await axios.put(
          `http://localhost:5000/api/testimonials/${editItem.id}`,
          data,
          { withCredentials: true }
        );
        toast.success("Testimonial updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/testimonials", data, {
          withCredentials: true,
        });
        toast.success("Testimonial created successfully!");
      }

      fetchTestimonials();
      setModalOpen(false);
      setEditItem(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  // ---------------- DELETE (Modal Trigger) ----------------
 const onDeleteClick = (row) => {
  setEditItem(row);  // store item for delete
  setDeleteModal(true);
};
  // ---------------- EDIT ----------------
  const editTestimonial = (row) => {
    setEditItem(row);
    setModalOpen(true);
  };

  const totalPages = Math.ceil(testimonials.length / perPage);
  const currentData = testimonials.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Testimonials</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Testimonial
        </button>
      </div>

      <div className="table-wrapper">
        <TableComponent
          columns={[
            { label: "ID", key: "id" },
            { label: "Title", key: "title" },
            { label: "Message", key: "message" },
            { label: "Testimonial Name", key: "testimonial_name" },
          ]}
          data={currentData}
          onEdit={editTestimonial}
          onDelete={onDeleteClick}   // <-- MODAL OPEN TRIGGER
        />
      </div>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <AddTestimonials
          initialData={editItem}
          onClose={() => {
            setModalOpen(false);
            setEditItem(null);
          }}
          onSave={saveTestimonial}
        />
      )}

      {/* DELETE MODAL */}
     <DeleteModal
  open={deleteModal}
  onClose={() => setDeleteModal(false)}
  onConfirm={async () => {
    await deleteTestimonialAPI(editItem.id);  // 🔥 API.js delete
    fetchTestimonials();                      // refresh table
  }}
/>


      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
