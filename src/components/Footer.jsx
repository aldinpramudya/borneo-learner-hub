import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#3D4756' }} className="text-white">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Tentang Aplikasi */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Tentang Aplikasi</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Platform pembelajaran interaktif yang menyediakan materi belajar,
            modul ajar, LKPD, dan glosarium untuk mendukung proses belajar
            mengajar yang lebih efektif.
          </p>
        </div>

        {/* Tautan Cepat */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Tautan Cepat</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/materi-belajar" className="text-gray-300 hover:text-white transition-colors">
                Materi Belajar
              </Link>
            </li>
            <li>
              <Link to="/modul-ajar" className="text-gray-300 hover:text-white transition-colors">
                Modul Ajar
              </Link>
            </li>
            <li>
              <Link to="/lkpd" className="text-gray-300 hover:text-white transition-colors">
                LKPD
              </Link>
            </li>
            <li>
              <Link to="/glosarium" className="text-gray-300 hover:text-white transition-colors">
                Glosarium
              </Link>
            </li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Kontak</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>kontak@aplikasi.com</span>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Surabaya, Jawa Timur, Indonesia</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bagian bawah: copyright */}
      <div className="border-t border-gray-500/40">
        <p className="text-center text-xs text-gray-300 py-4 px-6">
          © {new Date().getFullYear()} Nama Aplikasi. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  )
}