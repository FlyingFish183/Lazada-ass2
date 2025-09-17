// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useState, useEffect } from "react";

const Pagination = ({ 
  currentPage = 1, 
  totalPages = 1, 
  onPageChange, 
  totalItems = 0, 
  itemsPerPage = 20 
}) => {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const goToPage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      if (onPageChange) {
        onPageChange(newPage);
      }
    }
  };

  const renderPageNumbers = () => {
    let pages = [];

    // Don't show pagination if there's only 1 page or no pages
    if (totalPages <= 1) {
      return null;
    }

    // Always show first 3 pages, last page, and nearby pages
    if (page <= 3) {
      pages = [1, 2, 3, 4, 5].filter(p => p <= totalPages);
      if (totalPages > 5) {
        pages.push("...", totalPages);
      }
    } else if (page >= totalPages - 2) {
      pages = [1, "..."];
      for (let i = Math.max(1, totalPages - 4); i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages = [1, "...", page - 1, page, page + 1, "...", totalPages];
    }

    return pages.map((pageNum, index) =>
      pageNum === "..." ? (
        <span key={index} className="px-3 py-1 text-gray-500">
          ...
        </span>
      ) : (
        <button
          key={index}
          onClick={() => goToPage(pageNum)}
          className={`px-3 py-1 border rounded-md transition-colors ${
            page === pageNum
              ? "bg-cyan-600 text-white border-cyan-600"
              : "hover:bg-gray-100 border-gray-300"
          }`}
        >
          {pageNum}
        </button>
      )
    );
  };

  // Don't render pagination if there's only 1 page or no items
  if (totalPages <= 1 || totalItems === 0) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      {/* Results info */}
      <div className="text-sm text-gray-600">
        Showing {Math.min((page - 1) * itemsPerPage + 1, totalItems)} to {Math.min(page * itemsPerPage, totalItems)} of {totalItems} results
      </div>
      
      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          className={`px-3 py-1 border rounded-md transition-colors ${
            page === 1
              ? "opacity-40 cursor-not-allowed border-gray-300"
              : "hover:bg-gray-100 border-gray-300"
          }`}
        >
          &lt; Previous
        </button>

        {/* Page Numbers */}
        {renderPageNumbers()}

        {/* Next */}
        <button
          onClick={() => goToPage(page + 1)}
          disabled={page === totalPages}
          className={`px-3 py-1 border rounded-md transition-colors ${
            page === totalPages
              ? "opacity-40 cursor-not-allowed border-gray-300"
              : "hover:bg-gray-100 border-gray-300"
          }`}
        >
          Next &gt;
        </button>
      </div>
    </div>
  );
};

export default Pagination;
