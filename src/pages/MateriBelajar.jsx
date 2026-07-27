import { BookOpen, Search, SlidersHorizontal, Clock, PlayCircle, FileText, FlaskConical, PenLine } from 'lucide-react'
import MateriBelajarCard from '../components/MateriBelajarCard'
import Pagination from '../components/Pagination'

const materiList = [
  {
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    category: 'Biologi',
    categoryColor: '#2E7D32',
    bab: 'Bab 1',
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: '15 Menit Baca',
    title: 'Keanekaragaman Hayati di Lahan Basah',
    description:
      'Pelajari ekosistem unik lahan basah Kalimantan, mulai dari flora endemik hingga peran vitalnya dalam menjaga keseimbangan iklim global.',
    avatars: [
      { label: 'AJ', color: '#2E7D32' },
      { label: 'BT', color: '#16A34A' },
    ],
  },
  {
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400',
    category: 'Biologi',
    categoryColor: '#2563EB',
    bab: 'Bab 2',
    metaIcon: <PlayCircle className="w-3.5 h-3.5" />,
    metaText: 'Video & Kuis',
    title: 'Struktur dan Fungsi Sel Hewan',
    description:
      'Menjelajahi unit terkecil penyusun kehidupan. Identifikasi organel-organel sel dan fungsinya dalam proses metabolisme tubuh hewan.',
    avatars: [{ label: 'MK', color: '#CA8A04' }],
  },
  {
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400',
    category: 'Geografi',
    categoryColor: '#78350F',
    bab: 'Bab 1',
    metaIcon: <FileText className="w-3.5 h-3.5" />,
    metaText: 'Modul PDF',
    title: 'Geografi Sungai Mahakam',
    description:
      'Analisis spasial jalur transportasi air dan pengaruhnya terhadap pemukiman serta ekonomi masyarakat di sepanjang aliran sungai.',
    avatars: [
      { label: 'RS', color: '#2563EB' },
      { label: 'ID', color: '#7C3AED' },
    ],
  },
  {
    image: 'https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400',
    category: 'Fisika',
    categoryColor: '#4338CA',
    bab: 'Bab 3',
    metaIcon: <FlaskConical className="w-3.5 h-3.5" />,
    metaText: 'Lab Virtual',
    title: 'Hukum Fluida Statis',
    description:
      'Memahami prinsip Archimedes dan Pascal melalui simulasi interaktif. Pelajari bagaimana benda terapung, melayang, dan tenggelam.',
    avatars: [{ label: 'PA', color: '#2E7D32' }],
  },
  {
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400',
    category: 'Kimia',
    categoryColor: '#CA8A04',
    bab: 'Bab 1',
    metaIcon: <PenLine className="w-3.5 h-3.5" />,
    metaText: 'Ringkasan',
    title: 'Sistem Periodik Unsur',
    description:
      'Dalami sejarah perkembangan tabel periodik dan cara membaca sifat-sifat periodik unsur berdasarkan golongan dan periodenya.',
    avatars: [{ label: 'HS', color: '#DC2626' }],
  },
  {
    image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400',
    category: 'Matematika',
    categoryColor: '#7C3AED',
    bab: 'Bab 2',
    metaIcon: <FileText className="w-3.5 h-3.5" />,
    metaText: 'Latihan Soal',
    title: 'Persamaan Kuadrat & Fungsi',
    description:
      'Kuasai konsep akar-akar persamaan kuadrat dan cara menggambar grafik fungsi kuadrat dengan teknik yang mudah dipahami.',
    avatars: [{ label: 'YL', color: '#6366F1' }],
  },
]

export default function MateriBelajar() {
  return (
    <div className="bg-gray-50 min-h-full">
      {/* ---------- HERO ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
        <div
          className="relative rounded-3xl overflow-hidden px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12"
          style={{ backgroundColor: '#2E7D32' }}
        >
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Eksplorasi Ilmu Pengetahuan
            </h1>
            <p className="text-green-100 text-sm sm:text-base leading-relaxed">
              Temukan ribuan materi belajar berkualitas yang disusun khusus untuk siswa
              SMA Kelas X, menggabungkan standar nasional dengan kearifan lokal Kalimantan.
            </p>
          </div>

          <BookOpen
            className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 w-24 h-24 opacity-20 text-white"
            strokeWidth={1.5}
          />
        </div>
      </section>

      {/* ---------- FILTER ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_2fr] gap-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Mata Pelajaran</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-200">
              <option>Semua Pelajaran</option>
              <option>Biologi</option>
              <option>Fisika</option>
              <option>Kimia</option>
              <option>Matematika</option>
              <option>Geografi</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Bab / Topik</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-200">
              <option>Semua Bab</option>
              <option>Bab 1</option>
              <option>Bab 2</option>
              <option>Bab 3</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block invisible sm:visible">
              Cari
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari judul materi..."
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                />
              </div>
              <button
                type="button"
                className="shrink-0 w-11 h-11 flex items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: '#2E7D32' }}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- GRID MATERI ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
          {materiList.map((materi) => (
            <MateriBelajarCard key={materi.title} {...materi} />
          ))}
        </div>

        <Pagination currentPage={1} totalPages={12} />
      </section>
    </div>
  )
}