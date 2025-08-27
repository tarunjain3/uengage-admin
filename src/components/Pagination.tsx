import { ChevronLeftIcon, ChevronRightIcon } from '@/assets/icons';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 text-gray-500 bg-white border rounded hover:bg-gray-50 disabled:opacity-50"
      >
        <ChevronLeftIcon />
      </button>
      
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-2 text-sm font-medium rounded ${
            currentPage === page
              ? 'bg-blue-600 text-white'
              : 'text-gray-500 bg-white border hover:bg-gray-50'
          }`}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 text-gray-500 bg-white border rounded hover:bg-gray-50 disabled:opacity-50"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}
