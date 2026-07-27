import { Search } from 'lucide-react'
import ModulAjarCard from '../components/ModulAjarCard'
import TopicFilter from '../components/TopicFilter'
import Pagination from '../components/Pagination'

const topics = ['Semua Topik', 'Keanekaragaman Hayati', 'Ekosistem', 'Perubahan Lingkungan']

const modulList = [
  {
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    category: 'Keanekaragaman Hayati',
    categoryColor: '#2E7D32',
    title: 'Pelestarian Endemik Kalimantan',
    description:
      'Mempelajari berbagai spesies flora dan fauna unik di Kalimantan serta upaya konservasi berbasis komunitas untuk menjaga...',
  },
  {
    image: 'https://images.unsplash.com/photo-1441974231531-4c2f664j2211?w=400',
    category: 'Ekosistem',
    categoryColor: '#2563EB',
    title: 'Dinamika Sungai Mahakam',
    description:
      'Eksplorasi interaksi antara komponen biotik dan abiotik di sepanjang aliran sungai Mahakam, termasuk rantai makanan dan sikl...',
  },
  {
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400',
    category: 'Perubahan Lingkungan',
    categoryColor: '#78350F',
    title: 'Mitigasi Pencemaran Lahan',
    description:
      'Analisis dampak penambangan terhadap struktur tanah di Kalimantan dan strategi rehabilitasi lahan pasca-tambang melalui tekn...',
  },
  {
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400',
    category: 'Biologi Sel',
    categoryColor: '#2E7D32',
    title: 'Struktur Sel Tumbuhan Lokal',
    description:
      'Membedah organel sel pada tanaman endemik Kalimantan seperti Kantong Semar, memahami adaptasi seluler terhadap lingkungan ekstrem.',
  },
  {
    image: 'https://images.unsplash.com/photo-1637858868799-7f26a0640eb6?w=400',
    category: 'Genetika',
    categoryColor: '#2563EB',
    title: 'Hereditas & Variasi Genetik',
    description:
      'Prinsip dasar pewarisan sifat pada makhluk hidup dan bagaimana variasi genetik berkontribusi pada kemampuan bertahan...',
  },
  {
    image: 'https://images.unsplash.com/photo-1595856619767-ab739fa8a930?w=400',
    category: 'Etnobiologi',
    categoryColor: '#374151',
    title: 'Pengetahuan Tradisional Dayak',
    description:
      'Mengkaji pemanfaatan tanaman obat oleh masyarakat Dayak dari perspektif biologi modern dan pentingnya dokumentasi...',
  },
]

export default function ModulAjar() {
  return (
    <div className="bg-gray-50 min-h-full">
      {/* ---------- HEADER ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Modul Ajar</h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl leading-relaxed">
          Koleksi perangkat ajar Kurikulum Merdeka yang dirancang khusus untuk mendukung
          proses pembelajaran Biologi SMA Kelas X dengan kearifan lokal Kalimantan.
        </p>
      </section>

      {/* ---------- FILTER & SEARCH ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <TopicFilter topics={topics} />

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari modul..."
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
            />
          </div>
        </div>
      </section>

      {/* ---------- GRID MODUL ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
          {modulList.map((modul) => (
            <ModulAjarCard key={modul.title} {...modul} />
          ))}
        </div>

        <Pagination currentPage={1} totalPages={3} />
      </section>
    </div>
  )
}