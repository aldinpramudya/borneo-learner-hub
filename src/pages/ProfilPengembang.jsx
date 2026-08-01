import {
  Mail,
  Globe,
  Share2,
  UserRound,
  Star,
  BookText,
  GraduationCap,
  BookOpen,
} from 'lucide-react'
import SkillItem from '../components/SkillItem'
import EducationItem from '../components/EducationItem'
import SocialLinkCard from '../components/SocialLinkCard'

const skills = [
  'Pengembangan Instructional Design',
  'Etnobiologi & Konservasi Borneo',
  'Teknologi Pembelajaran Adaptif',
]

const educations = [
  {
    period: '2018 - 2021',
    degree: 'Doktor (S3) Teknologi Pendidikan',
    institution: 'Universitas Negeri Jakarta',
  },
  {
    period: '2012 - 2014',
    degree: 'Magister (S2) Pendidikan Biologi',
    institution: 'Universitas Mulawarman',
  },
  {
    period: '2007 - 2011',
    degree: 'Sarjana (S1) Pendidikan Biologi',
    institution: 'Universitas Mulawarman',
  },
]

const socials = [
  { icon: BookOpen, label: 'Scholar' },
]

const supporters = ['UNMUL', 'KEMENDIKBUD', 'BRIN', 'KALTIM PROV']

export default function ProfilPengembang() {
  return (
    <div className="bg-white min-h-full">
      {/* ---------- HERO ---------- */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
            alt="Dr. Andi Wijaya"
            className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl object-cover shrink-0 shadow-md"
          />

          <div className="flex flex-col items-center sm:items-start">
            <span
              className="inline-block text-xs font-medium text-white px-3 py-1 rounded-full mb-3"
              style={{ backgroundColor: '#2E7D32' }}
            >
              Pengembang Utama
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
              Dr. Andi Wijaya, M.Pd.
            </h1>
            <p className="font-medium mb-2" style={{ color: '#2E7D32' }}>
              Pakar Teknologi Pendidikan & Biologi
            </p>
            <p className="flex items-center gap-1.5 text-sm text-gray-500 mb-5">
              <GraduationCap className="w-4 h-4" />
              Universitas Mulawarman, Kalimantan Timur
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-2 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#2E7D32' }}
              >
                <Mail className="w-4 h-4" />
                Hubungi via Email
              </button>
              <button
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                <Globe className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TENTANG & KEAHLIAN ---------- */}
      <section className="bg-gray-50 mt-8 sm:mt-10 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-6">
            {/* Tentang Pengembang */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7">
              <h2 className="flex items-center gap-2.5 font-semibold text-gray-900 text-lg mb-4">
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: '#2E7D3220' }}
                >
                  <UserRound className="w-4.5 h-4.5" style={{ color: '#2E7D32' }} />
                </span>
                Tentang Pengembang
              </h2>

              <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-5">
                Berbekal pengalaman lebih dari 12 tahun di dunia pendidikan dan
                pengembangan kurikulum, saya berdedikasi untuk mentransformasi cara
                siswa SMA Class X mempelajari Biologi di era digital. Borneo Learning
                Hub merupakan manifestasi dari visi saya untuk menyatukan kekayaan
                biodiversitas Kalimantan dengan metodologi pembelajaran modern yang
                interaktif, inklusif, dan mudah diakses oleh siapa saja.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg">
                  <Star className="w-4 h-4 text-amber-400" />
                  12+ Tahun Pengalaman
                </span>
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg">
                  <BookText className="w-4 h-4" style={{ color: '#2E7D32' }} />
                  25+ Publikasi Ilmiah
                </span>
              </div>
            </div>

            {/* Keahlian Utama */}
            <div
              className="rounded-2xl p-6 sm:p-7 flex flex-col"
              style={{ backgroundColor: '#2E7D32' }}
            >
              <h2 className="font-semibold text-white text-lg mb-4">Keahlian Utama</h2>

              <ul className="flex flex-col gap-3 mb-6">
                {skills.map((skill) => (
                  <SkillItem key={skill} text={skill} />
                ))}
              </ul>

              <div className="border-t border-white/20 pt-4 mt-auto">
                <p className="text-xs text-green-100 mb-1">Pencapaian Terbaik</p>
                <p className="text-white font-semibold text-sm sm:text-base leading-snug">
                  Pemenang Inovasi Pembelajaran Digital 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PENDIDIKAN & TERHUBUNG ---------- */}
      <section className="py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pendidikan */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7">
              <h2 className="flex items-center gap-2.5 font-semibold text-gray-900 text-lg mb-6">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center bg-blue-50">
                  <GraduationCap className="w-4.5 h-4.5 text-blue-600" />
                </span>
                Pendidikan
              </h2>

              <div className="flex flex-col gap-6">
                {educations.map((edu, index) => (
                  <EducationItem
                    key={edu.degree}
                    {...edu}
                    isLast={index === educations.length - 1}
                  />
                ))}
              </div>
            </div>

            {/* Terhubung Secara Profesional */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-7">
              <h2 className="font-semibold text-gray-900 text-lg mb-5">
                Terhubung Secara Profesional
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {socials.map((social) => (
                  <SocialLinkCard key={social.label} {...social} />
                ))}
              </div>

              <div className="border-l-4 border-amber-300 bg-amber-50 rounded-r-lg px-4 py-3">
                <p className="text-xs sm:text-sm text-amber-800 italic leading-relaxed">
                  "Membangun masa depan pendidikan melalui kolaborasi dan inovasi
                  teknologi yang berpijak pada kearifan lokal."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}