import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface PaginationProps {
  currentPage: number;
  pageNumbers: (number | string)[];
  onPageChange: (page: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

const Pagination = ({
  currentPage,
  pageNumbers,
  onPageChange,
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: PaginationProps) => {
  return (
    <div className="flex items-center justify-end gap-2 mt-6">
      <button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="px-3 py-2 text-lg font-medium text-gray-700 hover:bg-gray-100 rounded-md disabled:cursor-not-allowed disabled:opacity-50 flex items-center gap-1"
      >
        <LuChevronLeft size={20} />
        Previous
      </button>

      {pageNumbers.map((page, index) => {
        if (page === "...") {
          return (
            <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
              {page}
            </span>
          );
        }

        return (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className={`min-w-10 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              currentPage === page
                ? "bg-white border border-gray-300 text-gray-900"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="px-3 py-2 text-lg font-medium text-gray-700 hover:bg-gray-100 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
      >
        Next
        <LuChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
