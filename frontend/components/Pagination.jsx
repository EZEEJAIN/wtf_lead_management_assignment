import React from "react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {

  const handlePage = (type, page) => {
    
    if (type === "prev" && currentPage > 1) {
      onPageChange(currentPage - 1);
    }

    if (type === "next" && currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }

    if (type === "page") {
      onPageChange(page);
    }
  };

  return (
    <div className="flex items-center gap-2 mt-4">

      <button
        onClick={() => handlePage("prev")}
        disabled={currentPage === 1}
        className="px-3 py-1 cursor-pointer border rounded disabled:opacity-50"
      >
        Prev
      </button>

         <button
        onClick={() => handlePage("next")}
        disabled={currentPage === totalPages}
        className="px-3 py-1 cursor-pointer border rounded disabled:opacity-50"
      >
        Next
      </button>

    </div>
  );
}