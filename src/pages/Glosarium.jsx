import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import GlosariumItem from '../components/GlosariumComponents'
import AlphabetFilter from '../components/AlphabetFilter'

const glosariumList = [
  {
    letter: 'A',
    term: 'Abiotik',
    category: 'Ekosistem',
    definition:
      'Komponen tak hidup dalam suatu ekosistem, seperti suhu, cahaya, air, tanah, dan udara, yang memengaruhi kelangsungan hidup organisme di dalamnya.',
  },
  {
    letter: 'B',
    term: 'Biodiversitas',
    category: 'Keanekaragaman Hayati',
    definition:
      'Keanekaragaman makhluk hidup di suatu wilayah, mencakup keragaman gen, spesies, dan ekosistem yang saling berinteraksi satu sama lain.',
  },
  {
    letter: 'E',
    term: 'Endemik',
    category: 'Biogeografi',
    definition:
      'Spesies yang hanya dapat ditemukan secara alami di suatu wilayah geografis tertentu dan tidak ditemukan di tempat lain di dunia.',
  },
  {
    letter: 'G',
    term: 'Genetika',
    category: 'Molekuler',
    definition:
      'Cabang ilmu biologi yang mempelajari pewarisan sifat, variasi genetik, dan struktur DNA pada makhluk hidup.',
  },
  {
    letter: 'K',
    term: 'Klorofil',
    category: 'Fisiologi Tumbuhan',
    definition:
      'Pigmen hijau pada tumbuhan yang berperan menyerap energi cahaya matahari untuk digunakan dalam proses fotosintesis.',
  },
]

export default function Glosarium() {
  const [activeLetter, setActiveLetter] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredList = useMemo(() => {
    return glosariumList.filter((item) => {
      const matchLetter = activeLetter === 'Semua' || item.letter === activeLetter
      const matchSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase())
      return matchLetter && matchSearch
    })
  }, [activeLetter, searchQuery])

  return (
    <div className="bg-gray-50 min-h-full">
      {/* ---------- HEADER ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#2E7D32' }}>
          Glosarium Biologi
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl leading-relaxed">
          Kumpulan istilah dan terminologi biologi yang disusun secara alfabetis untuk
          memudahkan siswa SMA Kelas X dalam memahami konsep-konsep kunci di Borneo
          Learning Hub.
        </p>
      </section>

      {/* ---------- SEARCH ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
          <Search className="w-4 h-4 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari istilah, definisi, atau kata kunci..."
            className="flex-1 text-sm bg-transparent focus:outline-none min-w-0"
          />
          <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
        </div>
      </section>

      {/* ---------- FILTER ALFABET ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-5 sm:pt-6">
        <AlphabetFilter active={activeLetter} onChange={setActiveLetter} />
      </section>

      {/* ---------- LIST ISTILAH ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        <div className="flex flex-col gap-4">
          {filteredList.length > 0 ? (
            filteredList.map((item) => <GlosariumItem key={item.term} {...item} />)
          ) : (
            <p className="text-center text-sm text-gray-400 py-10">
              Tidak ada istilah yang ditemukan.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}