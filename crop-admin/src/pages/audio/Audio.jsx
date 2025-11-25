import { useState, useEffect } from "react";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import AddAudio from "./AddAudio";
import axios from "axios";
import { toast } from "react-toastify";
import DeleteModal from "../../components/DeleteModal";
import { deleteAudioAPI } from "../../config/api";

export default function Audio() {
  const [audios, setAudios] = useState([]);

 const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
   const totalPages = Math.ceil(audios.length / perPage);
  const currentData = audios.slice((page - 1) * perPage, page * perPage);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteApi, setDeleteApi] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // ================= GET ALL AUDIOS ====================
  const fetchAudios = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/audio", {
        withCredentials: true,
      });

      setAudios(res.data.audios || []);
    } catch (err) {
      toast.error("Failed to load audio list!");
    }
  };

  useEffect(() => {
    fetchAudios();
  }, []);

  // ================= ADD / EDIT AUDIO ====================
  const saveAudio = async (data, setErrors) => {
    try {
      if (editItem) {
        await axios.put(
          `http://localhost:5000/api/audio/${editItem.id}`,
          data,
          {
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        toast.success("Audio updated!");
      } else {
        await axios.post("http://localhost:5000/api/audio", data, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Audio added!");
      }

      fetchAudios();
      setModalOpen(false);
      setEditItem(null);
    } catch (err) {
      setErrors(err.response?.data?.errors || {});
      toast.error("Something went wrong");
    }
  };

  const onDeleteClick = (row) => {
    setDeleteApi(() => () => deleteAudioAPI(row.id)); // callback assign
    setDeleteModal(true);
  };

  // ================= OPEN EDIT ====================
  const editAudio = (row) => {
    setEditItem(row);
    setModalOpen(true);
  };

 

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Audio List</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Audio
        </button>
      </div>

      <div className="table-wrapper">
        <TableComponent
          columns={[
            { label: "Title", key: "title" },

            // { label: "Category", key: "category" },

            // ================= IMAGE COLUMN =================
            {
              label: "Image",
              key: "image",
              render: (row) => {
                const imageUrl = row.image
                  ? `http://localhost:5000/uploads/${row.image}`
                  : null;

                const isImage =
                  row.image &&
                  ["jpg", "jpeg", "png", "webp"].includes(
                    row.image.split(".").pop().toLowerCase()
                  );

                return isImage ? (
                  <img
                    src={imageUrl}
                    alt="img"
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 8,
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  "—"
                );
              },
            },

            // ================= AUDIO COLUMN =================
            {
              label: "Audio",
              key: "audio",
              render: (row) => {
                const audioUrl = row.audio
                  ? `http://localhost:5000/uploads/${row.audio}`
                  : null;

                const isAudio =
                  row.audio &&
                  ["mp3", "wav", "ogg", "aac", "m4a"].includes(
                    row.audio.split(".").pop().toLowerCase()
                  );

                return isAudio ? (
                  <audio controls style={{ width: 150 }}>
                    <source src={audioUrl} />
                  </audio>
                ) : (
                  "—"
                );
              },
            },
          ]}
          data={currentData}
          onEdit={editAudio}
          onDelete={onDeleteClick}
             onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
        />
      </div>

      {modalOpen && (
        <AddAudio
          onClose={() => {
            setModalOpen(false);
            setEditItem(null);
          }}
          onSave={saveAudio}
          initialData={editItem}
        />
      )}
      <DeleteModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={async () => {
          await deleteApi(); // runs deleteAudioAPI(row.id)
          fetchAudios(); // refresh list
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
