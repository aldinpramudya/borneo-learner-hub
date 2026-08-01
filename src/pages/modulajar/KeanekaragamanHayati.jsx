import ModulDetailHeader from '../../components/modul-detail/ModulDetailHeader'
import LearningObjectives from '../../components/modul-detail/LearningObjectives'
import ModulOutline from '../../components/modul-detail/ModulOutline'

const objectives = [
  'Menjelaskan konsep keanekaragaman hayati pada tingkat gen, spesies, dan ekosistem.',
  'Mengidentifikasi flora dan fauna endemik khas Kalimantan.',
  'Menganalisis upaya konservasi berbasis komunitas dalam menjaga biodiversitas.',
]

const sections = [
  {
    title: 'Konsep Dasar Keanekaragaman Hayati',
    description: 'Pengertian dan tingkatan keanekaragaman hayati: gen, spesies, dan ekosistem.',
  },
  {
    title: 'Flora dan Fauna Endemik Kalimantan',
    description: 'Mengenal spesies unik yang hanya ditemukan di kawasan Kalimantan.',
  },
  {
    title: 'Ancaman terhadap Biodiversitas',
    description: 'Deforestasi, alih fungsi lahan, dan perburuan liar sebagai ancaman utama.',
  },
  {
    title: 'Konservasi Berbasis Komunitas',
    description: 'Studi kasus pelibatan masyarakat lokal dalam pelestarian keanekaragaman hayati.',
  },
]

export default function KeanekaragamanHayati() {
  return (
    <div className="bg-white min-h-full pb-14">
      <ModulDetailHeader
        image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800"
        category="Keanekaragaman Hayati"
        categoryColor="#2E7D32"
        title="Keanekaragaman Hayati"
        description="Mempelajari berbagai spesies flora dan fauna unik di Kalimantan serta upaya konservasi berbasis komunitas untuk menjaga kelestarian ekosistem."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 mt-10 flex flex-col gap-8">
        <LearningObjectives objectives={objectives} />

        <div>
          <h2 className="font-semibold text-gray-900 text-lg mb-4">Daftar Isi Modul</h2>
          <ModulOutline sections={sections} />
        </div>
      </div>
    </div>
  )
}