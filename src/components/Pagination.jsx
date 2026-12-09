
import "./Pagination.css";

function Pagination({ currentPage, totalPages, setCurrentPage }) {
  if (totalPages === 0) {
    return null;
  }

  const pageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => index + 1
  );

  const hasMoreThanThreePages = totalPages > 3;

  return (
    <section className="pagination">
      {hasMoreThanThreePages && (
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>
      )}

      {pageNumbers.map((page) => (
        <button
          type="button"
          key={page}
          className={currentPage === page ? "active" : ""}
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </button>
      ))}

      {hasMoreThanThreePages && (
        <>
          <span className="pagination-ellipsis">...</span>

          <button
            type="button"
            className={currentPage === totalPages ? "active" : ""}
            onClick={() => setCurrentPage(totalPages)}
          >
            {totalPages}
          </button>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </>
      )}
    </section>
  );
}

export default Pagination;
