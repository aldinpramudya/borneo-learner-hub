import { Link } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'

export default function LkpdDetailHeader({ title, kompetensiDasar }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
      <Link
        to="/lkpd"
        className="inline-flex items-center gap-1.5 text-sm font-medium mb-8"
        style={{ color: '#2E7D32' }}
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke LKPD
      </Link>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-5">
        {title}
      </h1>

      <div className="bg-green-50 border border-green-100 rounded-xl p-4 sm:p-5 mb-6">
        <p className="text-[11px] font-semibold text-green-700 tracking-wide mb-1.5">
          KOMPETENSI DASAR
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">{kompetensiDasar}</p>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors"
      >
        <Download className="w-4 h-4" />
        Unduh LKPD (PDF)
      </button>
    </section>
  )
}