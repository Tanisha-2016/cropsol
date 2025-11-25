import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import DeleteModal from "../../components/DeleteModal";
import { getBlogs, deleteBlog } from "../../config/api";

export default function Blogs() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [filter, setFilter] = useState("featured"); // default category
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
 const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
   const totalPages = Math.ceil(blogs.length / perPage);
  const currentData = blogs.slice((page - 1) * perPage, page * perPage);

  const fetchBlogs = async () => {
    const data = await getBlogs(filter); // fetch only selected category
    setBlogs(data);
  };

  useEffect(() => {
    fetchBlogs();
  }, [filter]);

  const onDeleteClick = (row) => {
    if (!row?.id) return;
    setDeleteId(row.id);
    setDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteBlog(deleteId);
    setDeleteModal(false);
    setDeleteId(null);
    fetchBlogs();
  };

 

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Blogs</div>
        <div style={{ display: "flex", gap: 20 }}>
          <label>
            <input type="radio" name="filter" value="featured" checked={filter === "featured"} onChange={e => setFilter(e.target.value)} /> Featured
          </label>
          <label>
            <input type="radio" name="filter" value="trending" checked={filter === "trending"} onChange={e => setFilter(e.target.value)} /> Trending
          </label>
          <button className="new-user-btn" onClick={() => navigate("/blogs/add")}>+ Add Blog</button>
        </div>
      </div>

      {blogs.length === 0 && <div style={{ padding: 20, textAlign: "center", color: "#ed1717" }}>No blogs found</div>}

      <div className="table-wrapper">
        <TableComponent
          rowKey="id"
          columns={[
            { label: "ID", key: "id" },
            { label: "Title", key: "title" },
            { label: "Sub Title", key: "sub_title" },
            { label: "Author", key: "author" },
            { label: "Published", key: "published_date" },
            { label: "Banner", render: row => row.banner_image ? <img src={`http://localhost:5000${row.banner_image}`} width={70} height={50} style={{ borderRadius: 6 }} /> : "-" },
          ]}
          data={currentData}
          onEdit={row => navigate(`/blogs/edit/${row.id}`)}
          onDelete={onDeleteClick}
           perPage={perPage}
          onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
        />
      </div>

      <DeleteModal open={deleteModal} onClose={() => setDeleteModal(false)} onConfirm={handleDelete} />

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
