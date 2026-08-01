import { useParams, Link, Navigate } from 'react-router-dom'
import { materiDetailRegistry } from './materi/registry'
import { ArrowLeft } from 'lucide-react'

export default function MateriDetail() {
  const { slug } = useParams()
  const DetailComponent = materiDetailRegistry[slug]

  // Kalau slug tidak ditemukan di registry, tampilkan halaman "belum tersedia"
  if (!DetailComponent) {
    return (
      <div className="bg-white min-h-full flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Materi Belum Tersedia</h1>
        <p className="text-gray-500 text-sm max-w-md">
          Halaman detail untuk materi ini sedang dalam penyusunan.
        </p>
        <Link
          to="/materi-belajar"
          className="flex items-center gap-1.5 text-sm font-medium mt-2"
          style={{ color: '#2E7D32' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Materi Belajar
        </Link>
      </div>
    )
  }

  return <DetailComponent />
}