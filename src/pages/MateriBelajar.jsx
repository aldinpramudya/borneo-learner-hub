import { useState, useMemo } from "react";

import {
  BookOpen,
  Search,
  SlidersHorizontal,
  Clock,
  PlayCircle,
  FileText,
  FlaskConical,
  PenLine,
} from "lucide-react";
import MateriBelajarCard from "../components/MateriBelajarCard";
import Pagination from "../components/Pagination";

// Gambar Lokal
import imgBukitSoerharto from "../assets/bukit-soeharto.jpg";
import imgHutanSamboja from "../assets/hutan-samboja.jpg";
import imgHutanLindungSungaiWain from "../assets/hutan-lindung-sungai-wain.jpeg";
import imgBukitBengkirai from "../assets/bukit-bengkirai.jpg";
import imgTamanNasionalKutai from "../assets/taman-nasional-kutai.jpeg"

const materiList = [
  {
    slug: "taman-hutan-raya-bukit-soeharto",
    image: imgBukitSoerharto,
    bab: "Bab 1",
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: "15 Menit Baca",
    title: "Taman Hutan Raya Bukit Soeharto",
    description:
      "Susuri hutan hujan tropis yang menjadi paru-paru Kalimantan Timur, dan temukan bagaimana kawasan konservasi ini menjaga kelangsungan hidup ribuan spesies flora dan fauna.",
  },
  {
    slug: "hutan-samboja",
    image: imgHutanSamboja,
    bab: "Bab 2",
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: "15 Menit Baca",
    title: "Hutan Samboja",
    description:
      "Masuki kawasan rehabilitasi satwa liar tempat orangutan dan beruang madu mendapat kesempatan kedua, dan pelajari perjuangan pelestarian habitat alami mereka.",
  },
  {
    slug: "hutan-lindung-sungai-wain",
    image: imgHutanLindungSungaiWain,
    bab: "Bab 3",
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: "15 Menit Baca",
    title: "Hutan Lindung Sungai Wain",
    description:
      "Selami peran vital hutan lindung ini sebagai sumber air bersih bagi ribuan warga Balikpapan, sekaligus benteng terakhir bagi orangutan liar Kalimantan.",
  },
  {
    slug: "bukit-bengkirai",
    image: imgBukitBengkirai,
    bab: "Bab 4",
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: "15 Menit Baca",
    title: "Bukit Bengkirai",
    description:
      "Naik ke kanopi hutan setinggi 30 meter lewat jembatan gantung legendaris, dan pahami bagaimana pohon raksasa Dipterocarpaceae membentuk ekosistem hutan hujan.",
  },
  {
    slug: "taman-nasional-kutai",
    image: imgTamanNasionalKutai,
    bab: "Bab 5",
    metaIcon: <Clock className="w-3.5 h-3.5" />,
    metaText: "15 Menit Baca",
    title: "Taman Nasional Kutai",
    description:
      "Jelajahi salah satu kawasan konservasi tertua di Indonesia, rumah bagi orangutan dan bekantan, sekaligus saksi bisu tantangan pelestarian di tengah tekanan pembangunan.",
  },
];



export default function MateriBelajar() {

  const [searchQuery, setSearchQuery] = useState("");

  const filteredMateri = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return materiList;

    return materiList.filter(
      (materi) =>
        materi.title.toLowerCase().includes(query) ||
        materi.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  
return (
    <div className="bg-gray-50 min-h-full">
      {/* ---------- HERO ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
        <div
          className="relative rounded-3xl overflow-hidden px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12"
          style={{ backgroundColor: "#2E7D32" }}
        >
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Hutan Tropis Kalimantan Timur
            </h1>
            <p className="text-green-100 text-sm sm:text-base leading-relaxed">
              Temukan materi belajar berkualitas yang disusun khusus
              untuk menggabungkan standar nasional dengan
              kearifan lokal Kalimantan.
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
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-80 md:w-96">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau kata kunci materi..."
              className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-200 shadow-sm"
            />
          </div>

          <button
            type="button"
            className="shrink-0 flex items-center justify-center gap-2 text-white text-sm font-medium px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#2E7D32" }}
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Cari</span>
          </button>
        </div>
      </section>

      {/* ---------- GRID MATERI ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-10 sm:pb-14">
        {filteredMateri.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
            {filteredMateri.map((materi) => (
              <MateriBelajarCard key={materi.slug} {...materi} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-gray-400 py-16">
            Tidak ada materi yang cocok dengan pencarian "{searchQuery}".
          </p>
        )}

        {filteredMateri.length > 0 && (
          <Pagination currentPage={1} totalPages={12} />
        )}
      </section>
    </div>
  );
}
