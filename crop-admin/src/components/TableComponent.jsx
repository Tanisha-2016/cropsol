import ActionMenu from "./ActionMenu";

export default function TableComponent({
  columns = [],
  data = [],
  onEdit,
  onDelete,
  onProductsClick,
  perPage,
  onPerPageChange
}) {
  return (
    <div>
      {/* ===== Top Bar ===== */}
      <div className="table-top-bar">
        <div className="show-entries">
          Show
          <select
            value={perPage}
            onChange={(e) => onPerPageChange(Number(e.target.value))}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
          entries
        </div>
      </div>

      {/* ===== Table ===== */}
      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>

            {columns.map((c, i) => (
              <th key={i}>{c.label}</th>
            ))}

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index}>
              <td>{index + 1}</td>

              {/* Render Columns */}
              {columns.map((col, i) => {
                // Custom render function exists
                if (col.render) return <td key={i}>{col.render(row)}</td>;

                // Default key-based render
                return <td key={i}>{row[col.key] ?? "-"}</td>;
              })}

              {/* ACTION MENU */}
              <td>
                <ActionMenu
                  onEdit={onEdit ? () => onEdit(row) : null}
                  onDelete={() => onDelete(row)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


// import ActionMenu from "./ActionMenu";

// export default function TableComponent({
//   columns = [],
//   data = [],
//   onEdit,
//   onDelete,
//   onProductsClick,

//   // Pagination Props
//   perPage,
//   onPerPageChange,
//   page,
//   totalPages,
//   onPageChange,
// }) {
//   return (
//     <div>
//       {/* TOP BAR */}
//       <div className="table-top-bar">
//         <div className="show-entries">
//           Show
//           <select
//             value={perPage}
//             onChange={(e) => onPerPageChange(Number(e.target.value))}
//           >
//             <option value="5">5</option>
//             <option value="10">10</option>
//             <option value="25">25</option>
//             <option value="50">50</option>
//           </select>
//           entries
//         </div>
//       </div>

//       {/* TABLE */}
//       <table className="user-table">
//         <thead>
//           <tr>
//             <th>#</th>
//             {columns.map((c, i) => (
//               <th key={i}>{c.label}</th>
//             ))}
//             <th></th>
//           </tr>
//         </thead>

//         <tbody>
//           {data.map((row, index) => (
//             <tr key={row.id}>
//               <td>{index + 1}</td>

//               {columns.map((col, i) => {
//                 if (col.render) return <td key={i}>{col.render(row)}</td>;

//                 return <td key={i}>{row[col.key] ?? "-"}</td>;
//               })}

//               <td>
//                 <ActionMenu
//                   onEdit={onEdit ? () => onEdit(row) : null}
//                   onDelete={() => onDelete(row)}
//                 />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* PAGINATION */}
//       {totalPages > 1 && (
//         <div className="pagination-wrapper">
//           <button
//             className="pagination-btn"
//             disabled={page === 1}
//             onClick={() => onPageChange(page - 1)}
//           >
//             Prev
//           </button>

//           <span className="pagination-info">
//             Page {page} of {totalPages}
//           </span>

//           <button
//             className="pagination-btn"
//             disabled={page === totalPages}
//             onClick={() => onPageChange(page + 1)}
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
