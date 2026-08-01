import { Link } from 'react-router-dom'
import { Eye, Download } from 'lucide-react'

export default function LkpdCard({ slug, image, badge, title, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="relative h-40 sm:h-44">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <span className="absolute top-3 right-3 text-[10px] font-semibold text-white bg-green-700 px-2.5 py-1 rounded uppercase tracking-wide">
          {badge}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 mb-1 text-base sm:text-lg leading-snug">
          {title}
        </h3>
        <span className="text-[11px] font-semibold text-green-700 tracking-wide mb-2">
          KOMPETENSI DASAR
        </span>
        <p className="text-xs sm:text-sm text-gray-500 mb-4 flex-1 leading-relaxed line-clamp-2">
          {description}
        </p>

        <div className="flex items-center gap-2">
          <Link
            to={`/lkpd/${slug}`}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
          >
            <Eye className="w-4 h-4" />
            Lihat Detail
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