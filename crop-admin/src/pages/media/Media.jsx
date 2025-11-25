import { useEffect, useState } from "react";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import axios from "axios";
import { toast } from "react-toastify";
import AddMedia from "./AddMedia";
import DeleteModal from "../../components/DeleteModal";
import { deleteMedia } from "../../config/api";

export default function Media() {
  const BASE_URL = "http://localhost:5000";

  const [media, setMedia] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteApi, setDeleteApi] = useState("");

  const fetchMedia = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/media", {
        withCredentials: true,
      });

      setMedia(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load media!");
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  // ---------------- DELETE (Open Modal) ----------------
const onDeleteClick = (row) => {
  setDeleteApi(row.id);   // id pass karenge
  setDeleteModal(true);
};


  // ---------------- SAVE ----------------
 // ---------------- SAVE ----------------
const saveMedia = async (formData) => {
  try {
    if (editItem) {
      let body;
      let config = { withCredentials: true };

      if (formData.get("file")) {
        // If user selected a new file, send FormData
        body = formData;
        config.headers = { "Content-Type": "multipart/form-data" };
      } else {
        // Only metadata, send JSON
        body = {
          title: formData.get("title"),
          description: formData.get("description"),
          category: formData.get("category"),
        };
      }

      await axios.put(
        `http://localhost:5000/api/media/${editItem.id}`,
        body,
        config
      );
      toast.success("Media updated!");
    } else {
      await axios.post(`http://localhost:5000/api/media`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Media added!");
    }

    fetchMedia();
    setModalOpen(false);
    setEditItem(null);
  } catch (err) {
    console.error(err);
    toast.error("Failed to save media!");
  }
};


// ---------------- EDIT ----------------
const editMedia = (row) => {
  setEditItem(row);
  setModalOpen(true);
};

  const totalPages = Math.ceil(media.length / perPage);
  const currentData = media.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Media Library</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Media
        </button>
      </div>

      <div className="table-wrapper">
        <TableComponent
          columns={[
            {
              label: "Preview",
              key: "preview",
              render: (row) =>
                row.type === "video" ? (
                  <video
                    src={BASE_URL + row.url}
                    width={80}
                    height={60}
                    style={{ borderRadius: 8, objectFit: "cover" }}
                    controls
                  />
                ) : (
                  <img
                    src={BASE_URL + row.url}
                    width={80}
                    height={60}
                    style={{ borderRadius: 8, objectFit: "cover" }}
                  />
                ),
            },
            { label: "Title", key: "title" },
            { label: "Type", key: "type" },
            { label: "Category", key: "category" },
          ]}
          data={currentData}
          onEdit={editMedia}
          onDelete={onDeleteClick} // <-- DELETE MODAL TRIGGER
        />
      </div>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <AddMedia
          initialData={editItem}
          onClose={() => {
            setModalOpen(false);
            setEditItem(null);
          }}
          onSave={saveMedia}
        />
      )}

      {/* DELETE MODAL */}
     <DeleteModal
  open={deleteModal}
  onClose={() => setDeleteModal(false)}
  onConfirm={async () => {
    await deleteMedia(deleteApi);  // <-- api.js function call
    fetchMedia();                  // refresh list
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
