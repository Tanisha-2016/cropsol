// import { useEffect, useState } from "react";
// import TableComponent from "../../components/TableComponent";
// import Pagination from "../../components/Pagination";
// import axios from "axios";
// import { toast } from "react-toastify";

// export default function Contact() {
//   const [contacts, setContacts] = useState([]);
//   const [page, setPage] = useState(1);

//   const perPage = 6;

//   // GET CONTACTS
//   const fetchContacts = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/contact/contact-us");
//       setContacts(res.data.data || []);
//     } catch (err) {
//       toast.error("Failed to load contacts");
//     }
//   };

//   useEffect(() => {
//     fetchContacts();
//   }, []);

//   // DELETE
//   const deleteContact = async (row) => {

//     try {
//       await axios.delete(`http://localhost:5000/api/contact/contact-us/${row.id}`);
//       toast.success("Deleted successfully");
//       fetchContacts();
//     } catch (err) {
//       toast.error("Delete failed");
//     }
//   };

//   const totalPages = Math.ceil(contacts.length / perPage);
//   const currentData = contacts.slice((page - 1) * perPage, page * perPage);

//   return (
//     <div className="page-content">
//       <div className="page-header">
//         <div className="head-title">Contact Messages Details</div>
//       </div>

//       {contacts.length === 0 && (
//         <div
//           style={{
//             padding: 20,
//             textAlign: "center",
//             color: "#ed1717",
//             fontWeight: 600,
//           }}
//         >
//           No contact messages found
//         </div>
//       )}

//       <div className="table-wrapper">
//         <TableComponent
//           rowKey="id"
//           columns={[
//             { label: "Name", key: "name" },
//             { label: "Email", key: "email" },
//             { label: "Phone", key: "phone" },
//             { label: "Message", key: "message" },
//           ]}
//           data={currentData}
//           onEdit={null}
//           onDelete={deleteContact}
//         />
//       </div>

//       <Pagination
//         currentPage={page}
//         totalPages={totalPages}
//         onPageChange={setPage}
//       />
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import TableComponent from "../../components/TableComponent";
import Pagination from "../../components/Pagination";
import axios from "axios";
import { toast } from "react-toastify";
import DeleteModal from "../../components/DeleteModal";

export default function Contact() {
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  const totalPages = Math.ceil(contacts.length / perPage);
  const currentData = contacts.slice((page - 1) * perPage, page * perPage);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteApi, setDeleteApi] = useState("");

  // GET CONTACTS
  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contact/contact-us");
      setContacts(res.data.data || []);
    } catch (err) {
      toast.error("Failed to load contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // DELETE CLICK → Open modal
  const onDeleteClick = (row) => {
    setDeleteApi(`http://localhost:5000/api/contact/contact-us/${row.id}`);
    setDeleteModal(true);
  };

 

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">Contact Messages Details</div>
      </div>

      {contacts.length === 0 && (
        <div
          style={{
            padding: 20,
            textAlign: "center",
            color: "#ed1717",
            fontWeight: 600,
          }}
        >
          No contact messages found
        </div>
      )}

      <div className="table-wrapper">
        <TableComponent
          rowKey="id"
          columns={[
            { label: "Name", key: "name" },
            { label: "Email", key: "email" },
            { label: "Phone", key: "phone" },
            { label: "Message", key: "message" },
          ]}
          data={currentData}
          onEdit={null}
          onDelete={onDeleteClick}   
           perPage={perPage}
          onPerPageChange={(val) => {
            setPerPage(val);
            setPage(1);
          }}
        />
      </div>

      {/* DELETE MODAL */}
      <DeleteModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        deleteApi={deleteApi}
        onSuccess={fetchContacts}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
