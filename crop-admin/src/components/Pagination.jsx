export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const prevPage = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const nextPage = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination-wrapper">
      <span className="pagination-info">
        Page {currentPage} of {totalPages}
      </span>

      <div className="pagination-buttons">
        <button className="pg-btn" onClick={prevPage} disabled={currentPage === 1}>
          <i className="ri-arrow-left-s-line"></i>
        </button>

        <button className="pg-btn" onClick={nextPage} disabled={currentPage === totalPages}>
          <i className="ri-arrow-right-s-line"></i>
        </button>
      </div>
    </div>
  );
}
