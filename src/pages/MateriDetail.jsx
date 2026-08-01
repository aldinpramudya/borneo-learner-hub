import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function MateriDetail() {
  const { slug } = useParams()

  // Ubah slug jadi judul yang enak dibaca, misal "bukit-soeharto" -> "Bukit Soeharto"
  const title = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <div className="bg-white min-h-full flex flex-col items-center justify-center gap-4 px-4 py-10 sm:px-6 sm:py-16 md:px-8 md:py-24">
      <Link
        to="/materi-belajar"
        className="self-start sm:self-center flex items-center gap-1.5 text-sm font-medium mb-2"
        style={{ color: '#2E7D32' }}
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Materi Belajar
      </Link>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2E7D32] text-center">
        {title}
      </h1>
      <p className="text-[#2E7D32] text-sm sm:text-base text-center max-w-md">
        Halaman detail untuk materi "{title}". Konten lengkap akan ditambahkan di sini.
      </p>

      <p className="text-xs text-gray-400 text-center">
        Slug saat ini: <code className="bg-gray-100 px-2 py-1 rounded">{slug}</code>
      </p>
    </div>
  )
}