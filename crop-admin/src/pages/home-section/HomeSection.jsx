import { useEffect, useState } from "react";
import TableComponent from "../../components/TableComponent";
import AddHomeSection from "./AddHomeSection";
import Pagination from "../../components/Pagination";
import axios from "axios";
import { toast } from "react-toastify";

export default function HomeSection() {
  const [homeData, setHomeData] = useState([]);
 const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // ---------------- GET HOME SECTION ----------------
  const fetchHomeSection = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/home/home-section"
      );
      const data = res.data.data ? [res.data.data] : [];

      setHomeData(data);
    } catch (err) {
      console.error("Error fetching home section:", err);
      setHomeData([]);
    }
  };

  useEffect(() => {
    fetchHomeSection();
  }, []);

  // ---------------- ADD / EDIT HOME SECTION ----------------
  const saveHomeSection = async (formData) => {
    try {
      if (editItem) {
        // ---------------- UPDATE ----------------
        await axios.put(
          `http://localhost:5000/api/home/home-section/${editItem.id}`,
          formData,
          {
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        toast.success("Updated successfully!");
      } else {
        // ---------------- CREATE ----------------
        await axios.post(
          "http://localhost:5000/api/home/home-section",
          formData,
          {
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        toast.success("Saved successfully!");
      }

      fetchHomeSection();
      setModalOpen(false);
      setEditItem(null);
    } catch (err) {
      console.log("Save error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  // ---------------- DELETE SECTION ----------------
  const deleteHomeSection = async (row) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/home/home-section/${row.id}`,
        {
          withCredentials: true,
        }
      );

      toast.success("Deleted successfully!");
      fetchHomeSection();
    } catch (err) {
      console.error("Delete error:", err);
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const editSection = (row) => {
    setEditItem(row);
    setModalOpen(true);
  };

  const totalPages = Math.ceil(homeData.length / perPage);
  const currentData = homeData.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Home Section</div>

        <button
          className="new-user-btn"
          onClick={() => {
            setEditItem(null);
            setModalOpen(true);
          }}
        >
          + Add Home Section
        </button>
      </div>

      <div className="table-wrapper">
        <TableComponent
          columns={[
            { label: "ID", key: "id" },
            { label: "Title", key: "title" },
            { label: "Description", key: "description" },

            {
              label: "Video",
              render: (row) =>
                row.home_video ? (
                  <video
                    src={`http://localhost:5000${row.home_video}`}
                    width={80}
                    height={60}
                    style={{ borderRadius: 8, objectFit: "cover" }}
                    controls
                  />
                ) : (
                  "-"
                ),
            },

            {
              label: "Banner",
              render: (row) =>
                row.home_banner_image ? (
                  <img
                    src={`http://localhost:5000${row.home_banner_image}`}
                    width={80}
                    height={60}
                    style={{ borderRadius: 6, objectFit: "cover" }}
                  />
                ) : (
                  "-"
                ),
            },
          ]}
          data={currentData}
          onEdit={editSection}
          onDelete={deleteHomeSection}
             onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
        />
      </div>

      {modalOpen && (
        <AddHomeSection
          initialData={editItem}
          onClose={() => {
            setModalOpen(false);
            setEditItem(null);
          }}
          onSave={saveHomeSection}
        />
      )}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
