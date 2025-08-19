import { useState } from "react";

const Pagination = ({ totalPages = 102, initialPage = 1 }) => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPageNumbers = () => {
    let pages = [];

    // Always show first 3 pages, last page, and nearby pages
    if (currentPage <= 3) {
      pages = [1, 2, 3, 4, 5, "...", totalPages];
    } else if (currentPage >= totalPages - 2) {
      pages = [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
    }

    return pages.map((page, index) =>
      page === "..." ? (
        <span key={index} className="px-3 py-1">
          ...
        </span>
      ) : (
        <button
          key={index}
          onClick={() => goToPage(page)}
          className={`px-3 py-1 border rounded-md ${
            currentPage === page
              ? "bg-cyan-600 text-white border-cyan-600"
              : "hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      )
    );
  };

  return (
    <div className="flex items-center gap-2 justify-center mt-6">
      {/* Previous */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 border rounded-md ${
          currentPage === 1
            ? "opacity-40 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
      >
        &lt;
      </button>

      {/* Page Numbers */}
      {renderPageNumbers()}

      {/* Next */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 border rounded-md ${
          currentPage === totalPages
            ? "opacity-40 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
