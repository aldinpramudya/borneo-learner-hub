import { CheckCircle2, Download } from 'lucide-react'
import LkpdCard from '../components/LkpdCard'
import Pagination from '../components/Pagination'

const lkpdList = [
  {
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    badge: 'Biologi X',
    title: 'LKPD 01: Keanekaragaman Hayati di Kalimantan',
    description:
      'Menganalisis berbagai tingkat keanekaragaman hayati di Indonesia serta ancaman dan...',
  },
  {
    image: 'https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?w=400',
    badge: 'Biologi X',
    title: 'LKPD 02: Struktur dan Replikasi Virus',
    description:
      'Menganalisis struktur, replikasi dan peran virus dalam kehidupan berdasarkan fakta-fakta kesehatan.',
  },
  {
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400',
    badge: 'Biologi X',
    title: 'LKPD 03: Aliran Energi dalam Ekosistem',
    description:
      'Menganalisis interaksi antar komponen ekosistem dan jaring-jaring makanan dalam lingkungan sekitar.',
  },
  {
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400',
    badge: 'Biologi X',
    title: 'LKPD 04: Plantae: Klasifikasi & Manfaat',
    description:
      'Mengelompokkan tumbuhan ke dalam divisio berdasarkan ciri-ciri umum dan siklus hidupnya.',
  },
]

export default function Lkpd() {
  return (
    <div className="bg-gray-50 min-h-full">
      {/* ---------- BREADCRUMB & HEADER ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8">
        <p className="text-xs text-gray-400 mb-4">
          Beranda <span className="mx-1">/</span>
          <span className="font-medium" style={{ color: '#2E7D32' }}>LKPD</span>
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Lembar Kerja Peserta Didik
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl leading-relaxed mb-5">
          Kumpulan instrumen pembelajaran interaktif yang dirancang untuk membantu siswa
          Kelas X dalam menguasai konsep-konsep Biologi secara mandiri maupun berkelompok.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 px-3 py-1.5 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Terverifikasi Kurikulum Merdeka
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full">
            <Download className="w-3.5 h-3.5" />
            120+ Unduhan
          </span>
        </div>
      </section>

      {/* ---------- GRID LKPD (tanpa filter) ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-5 mb-10">
          {lkpdList.map((lkpd) => (
            <LkpdCard key={lkpd.title} {...lkpd} />
          ))}
        </div>

        <Pagination currentPage={1} totalPages={6} />
      </section>

      {/* ---------- CTA BANNER ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-10 sm:pb-14">
        <div
          className="rounded-2xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          style={{ backgroundColor: '#2E7D32' }}
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Butuh Panduan Khusus?
            </h2>
            <p className="text-green-100 text-sm sm:text-base max-w-lg leading-relaxed">
              Kami menyediakan modul ajar lengkap yang terintegrasi dengan LKPD ini untuk
              membantu Bapak/Ibu Guru dalam proses pengajaran di kelas.
            </p>
          </div>

          <button
            type="button"
            className="shrink-0 bg-white text-sm font-medium px-5 py-3 rounded-lg hover:bg-gray-50 transition-colors w-full md:w-auto"
            style={{ color: '#2E7D32' }}
          >
            Lihat Modul Ajar
          </button>
        </div>
      </section>
    </div>
  )
}