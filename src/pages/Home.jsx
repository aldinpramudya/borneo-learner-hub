import { PlayCircle, BookOpen, Video, HelpCircle, FileText, Users, Library } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import MateriCard from '../components/MateriCard'

const features = [
  {
    icon: <BookOpen className="w-6 h-6" style={{ color: '#2E7D32' }} />,
    iconBg: '#2E7D3220',
    title: 'Materi Interaktif',
    description: 'Bahan ajar teks yang diperkaya dengan multimedia untuk pemahaman yang lebih mendalam.',
  },
  {
    icon: <Video className="w-6 h-6 text-blue-600" />,
    iconBg: '#DBEAFE',
    title: 'Video Pembelajaran',
    description: 'Visualisasi konsep kompleks oleh instruktur berpengalaman dalam format video HD.',
  },
  {
    icon: <HelpCircle className="w-6 h-6 text-amber-600" />,
    iconBg: '#FEF3C7',
    title: 'Latihan Soal & Quiz',
    description: 'Uji pemahaman Anda dengan ratusan soal latihan yang disertai pembahasan instan.',
  },
  {
    icon: <FileText className="w-6 h-6" style={{ color: '#2E7D32' }} />,
    iconBg: '#2E7D3220',
    title: 'Modul Ajar PDF',
    description: 'Unduh modul standar nasional untuk belajar mandiri kapan saja dan di mana saja.',
  },
  {
    icon: <Users className="w-6 h-6 text-indigo-600" />,
    iconBg: '#E0E7FF',
    title: 'Diskusi Kolaboratif',
    description: 'Berinteraksi dengan sesama pelajar untuk memecahkan masalah pembelajaran bersama.',
  },
  {
    icon: <Library className="w-6 h-6 text-slate-600" />,
    iconBg: '#E2E8F0',
    title: 'Glosarium Lengkap',
    description: 'Kamus istilah teknis mata pelajaran untuk memudahkan pencarian definisi kunci.',
  },
]

const materiTerbaru = [
  {
    image: 'https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?w=400',
    category: 'Biologi',
    categoryColor: '#2E7D32',
    title: 'Sintesis Protein & Rekayasa Genetika',
    description: 'Memahami mekanisme dasar kehidupan di tingkat seluler.',
    duration: '45 Menit',
  },
  {
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    category: 'Geografi',
    categoryColor: '#2563EB',
    title: 'Ekosistem Hutan Hujan Tropis Borneo',
    description: 'Mempelajari keanekaragaman hayati dan peran hutan dunia.',
    duration: '30 Menit',
  },
  {
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400',
    category: 'Kimia',
    categoryColor: '#CA8A04',
    title: 'Sistem Periodik Unsur & Ikatan Kimia',
    description: 'Dasar-dasar pembentukan zat di alam semesta.',
    duration: '55 Menit',
  },
  {
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    category: 'Matematika',
    categoryColor: '#DC2626',
    title: 'Eksponen & Logaritma Tingkat Lanjut',
    description: 'Penerapan fungsi eksponensial dalam kehidupan nyata.',
    duration: '60 Menit',
  },
]

export default function Home() {
  return (
    <div className="bg-white min-h-full">
      {/* ---------- HERO ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Teks kiri */}
          <div className="text-center md:text-left">

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Selamat Datang di{' '}
              <span style={{ color: '#2E7D32' }}>BORNEO LEARNING HUB</span>
            </h1>

            <p className="text-gray-500 text-sm sm:text-base mb-6 max-w-md mx-auto md:mx-0">
              Pusat eksplorasi ilmu pengetahuan digital yang dirancang khusus untuk
              mendukung kemajuan belajar siswa SMA Kelas X di seluruh Kalimantan.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-8">
              <button
                type="button"
                className="w-full sm:w-auto px-6 py-3 rounded-lg text-white font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#2E7D32' }}
              >
                Mulai Belajar Sekarang
              </button>
            </div>
          </div>

          {/* Gambar kanan */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600"
              alt="Siswa belajar"
              className="rounded-3xl w-full h-64 sm:h-80 md:h-96 object-cover"
            />
            <div className="absolute -bottom-4 right-2 sm:right-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#2E7D3220' }}
              >
                <span style={{ color: '#2E7D32' }}>📈</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Progres Belajar</p>
                <p className="text-xs text-gray-500">Naik 24% Minggu Ini</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Unggulan */}
      <section className="bg-gray-50 py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Eksplorasi Fitur Unggulan
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              Berbagai instrumen pembelajaran digital yang dirancang untuk memaksimalkan
              potensi akademik Anda melalui pendekatan interaktif.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Materi */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Materi Terbaru</h2>
              <p className="text-sm sm:text-base text-gray-500 max-w-lg">
                Update mingguan materi sesuai dengan perkembangan kurikulum terkini untuk
                memastikan Anda tidak tertinggal pelajaran.
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-medium whitespace-nowrap"
              style={{ color: '#2E7D32' }}
            >
              Lihat Semua Materi →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {materiTerbaru.map((materi) => (
              <MateriCard key={materi.title} {...materi} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}