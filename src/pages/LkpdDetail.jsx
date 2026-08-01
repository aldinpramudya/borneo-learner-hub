import { useParams, Link } from 'react-router-dom'
import { lkpdDetailRegistry } from './lkpd/registry'
import { ArrowLeft } from 'lucide-react'

export default function LkpdDetail() {
  const { slug } = useParams()
  const DetailComponent = lkpdDetailRegistry[slug]

  if (!DetailComponent) {
    return (
      <div className="bg-white min-h-full flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">LKPD Belum Tersedia</h1>
        <p className="text-gray-500 text-sm max-w-md">
          Halaman detail untuk LKPD ini sedang dalam penyusunan.
        </p>
        <Link
          to="/lkpd"
          className="flex items-center gap-1.5 text-sm font-medium mt-2"
          style={{ color: '#2E7D32' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke LKPD
        </Link>
      </div>
    )
  }

  return <DetailComponent />
}