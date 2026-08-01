import { Link } from 'react-router-dom'
import { Eye, Download } from 'lucide-react'

export default function ModulAjarCard({ slug, image, category, categoryColor, title, description }) {
   return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="relative h-40 sm:h-44">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <span
          className="absolute top-3 left-3 text-[10px] font-semibold text-white px-2.5 py-1 rounded uppercase tracking-wide"
          style={{ backgroundColor: categoryColor }}
        >
          {category}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 mb-2 text-base sm:text-lg leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mb-4 flex-1 leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="flex items-center gap-2">
          <Link
            to={`/modul-ajar/${slug}`}
            className="flex-1 flex items-center justify-center gap-2 text-white text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#2E7D32' }}
          >
            <Eye className="w-4 h-4" />
            Lihat Modul
          </Link>
          <button
            type="button"
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}