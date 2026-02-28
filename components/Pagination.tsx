import React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

type Props = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({ totalPages, currentPage, onPageChange }: Props) => {
  const getPageNumbers = () => {
    const pages = [];
    const showMax = 5;

    if (totalPages <= showMax) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        if (!pages.includes("...")) pages.push("...");
      }
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-3 mt-10 mb-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2.5 rounded-xl transition-all duration-300 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed group border border-white/5 hover:border-white/20 active:scale-95 bg-white/5 backdrop-blur-sm"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" />
      </button>

      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
        {getPageNumbers().map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span className="px-2 py-1 flex items-center justify-center">
                <MoreHorizontal className="w-4 h-4 text-gray-600" />
              </span>
            ) : (
              <button
                onClick={() => onPageChange(page as number)}
                className={`
                  min-w-[42px] h-10 px-3 flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300
                  ${
                    currentPage === page
                      ? "bg-linear-to-br from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] scale-105"
                      : "text-gray-400 hover:bg-white/10 hover:text-white"
                  }
                  active:scale-95
                `}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2.5 rounded-xl transition-all duration-300 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed group border border-white/5 hover:border-white/20 active:scale-95 bg-white/5 backdrop-blur-sm"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" />
      </button>
    </div>
  );
};

export default Pagination;
