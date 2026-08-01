import { Link } from 'react-router-dom'
import { ArrowLeft, Download, Eye } from 'lucide-react'

export default function ModulDetailHeader({ image, category, categoryColor, title, description }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
      <Link
        to="/modul-ajar"
        className="inline-flex items-center gap-1.5 text-sm mb-6"
        style={{ color: '#2E7D32' }}
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Modul Ajar
      </Link>

      <div className="rounded-2xl overflow-hidden mb-6">
        <img src={image} alt={title} className="w-full h-52 sm:h-72 object-cover" />
      </div>

      <span
        className="inline-block text-[11px] font-semibold text-white px-2.5 py-1 rounded uppercase tracking-wide mb-3"
        style={{ backgroundColor: categoryColor }}
      >
        {category}
      </span>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
        {title}
      </h1>
      <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-6 max-w-2xl">
        {description}
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 text-white text-sm font-medium px-5 py-3 rounded-lg hover:opacity-90 transition-opacity"
          style={{ backgroundColor: '#2E7D32' }}
        >
          <Download className="w-4 h-4" />
          Unduh Modul PDF
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 text-gray-700 text-sm font-medium px-5 py-3 rounded-lg border border-gray-200 hover:bg-gray-50"
        >
          <Eye className="w-4 h-4" />
          Pratinjau Online
        </button>
      </div>
    </section>
  )
}