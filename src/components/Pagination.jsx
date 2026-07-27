import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ currentPage = 1, totalPages = 12 }) {
  const pages = [1, 2, 3]

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      <button
        type="button"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium ${
            page === currentPage
              ? 'text-white'
              : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
          style={page === currentPage ? { backgroundColor: '#2E7D32' } : {}}
        >
          {page}
        </button>
      ))}

      <span className="text-gray-400 px-1">...</span>

      <button
        type="button"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium"
      >
        {totalPages}
      </button>

      <button
        type="button"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}