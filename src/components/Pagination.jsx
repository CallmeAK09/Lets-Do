
import "./Pagination.css";

function Pagination({ currentPage, totalPages, setCurrentPage }) {
  const pageNumbers = [];

    for (let page = 1; page <= Math.min(3, totalPages); page++) {
    pageNumbers.push(page);
    }

  return (
    <section className="pagination">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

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

        {totalPages > 3 && (
        <>
            <span className="pagination-ellipsis">...</span>

            <button
            type="button"
            className={currentPage === totalPages ? "active" : ""}
            onClick={() => setCurrentPage(totalPages)}
            >
            {totalPages}
            </button>
        </>
        )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </section>
  );
}

export default Pagination;
