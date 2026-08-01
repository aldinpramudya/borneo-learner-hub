import DetailHero from '../../components/materi-detail/DetailHero'
import FastFacts from '../../components/materi-detail/FastFacts'
import ContentSection from '../../components/materi-detail/ContentSection'
import PhotoGallery from '../../components/materi-detail/PhotoGallery'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import imgBukitSoerharto from '../../assets/bukit-soeharto.jpg'

const facts = [
  { label: 'Lokasi', value: 'Kutai Kartanegara & PPU, Kalimantan Timur' },
  { label: 'Luas Kawasan', value: '± 61.850 hektare' },
  { label: 'Status', value: 'Taman Hutan Raya (Tahura)' },
  { label: 'Ekosistem Utama', value: 'Hutan Hujan Tropis Dataran Rendah' },
]

const galleryImages = [
  { src: imgBukitSoerharto, caption: 'Kanopi hutan Bukit Soeharto' },
  { src: imgBukitSoerharto, caption: 'Vegetasi khas dataran rendah' },
  { src: imgBukitSoerharto, caption: 'Jalur pengamatan flora endemik' },
]

export default function TamanHutanRayaBukitSoeharto() {
  return (
    <div className="bg-white min-h-full">
      <DetailHero
        image={imgBukitSoerharto}
        bab="Bab 1"
        metaText="15 Menit Baca"
        title="Taman Hutan Raya Bukit Soeharto"
        intro="Mengenal kawasan konservasi hutan hujan tropis yang menjadi paru-paru Kalimantan Timur."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14">
        {/* Fast Facts */}
        <div className="mb-12">
          <FastFacts facts={facts} />
        </div>

        {/* Konten utama */}
        <ContentSection number="1" title="Mengenal Tahura Bukit Soeharto">
          <p>
            Taman Hutan Raya Bukit Soeharto merupakan kawasan konservasi yang
            membentang di antara Kota Balikpapan dan Samarinda, Kalimantan Timur.
            Kawasan ini ditetapkan sebagai upaya pelestarian hutan hujan tropis
            dataran rendah yang menjadi rumah bagi beragam flora dan fauna khas
            Kalimantan.
          </p>
          <p>
            Posisinya yang strategis, tepat di jalur utama penghubung dua kota
            besar, menjadikan kawasan ini penting sebagai penyangga ekologis di
            tengah perkembangan pembangunan di sekitarnya, termasuk kawasan Ibu
            Kota Nusantara (IKN).
          </p>
        </ContentSection>

        <ContentSection number="2" title="Keanekaragaman Hayati">
          <p>
            Hutan ini didominasi oleh pohon-pohon dari famili Dipterocarpaceae,
            kelompok pohon besar bernilai ekologis tinggi yang menjadi ciri khas
            hutan hujan tropis Kalimantan. Selain itu, kawasan ini juga menjadi
            habitat bagi berbagai satwa liar, mulai dari primata, burung, hingga
            serangga endemik.
          </p>
          <p>
            Keberadaan vegetasi yang lebat berperan penting dalam menjaga siklus
            air, mencegah erosi, serta menyerap karbon dalam jumlah besar —
            menjadikan kawasan ini salah satu "paru-paru" penting di Kalimantan
            Timur.
          </p>
        </ContentSection>

        <ContentSection number="3" title="Tantangan Pelestarian">
          <p>
            Seperti banyak kawasan konservasi lain di Kalimantan, Tahura Bukit
            Soeharto menghadapi tekanan dari aktivitas pertambangan, alih fungsi
            lahan, serta risiko kebakaran hutan di musim kemarau. Upaya restorasi
            dan penegakan kawasan lindung terus dilakukan untuk menjaga fungsi
            ekologisnya.
          </p>
        </ContentSection>

        {/* Galeri */}
        <div className="mt-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
            Galeri Kawasan
          </h2>
          <PhotoGallery images={galleryImages} />
        </div>
      </div>
    </div>
  )
}