import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, Globe } from 'lucide-react'

const ICONS = {
  website: Globe,
}

export default function DetailHero({ image, bab, metaText, title, intro , links}) {
  return (
    <section className="relative">
      <div className="h-64 sm:h-80 md:h-[26rem] w-full">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-end">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-6 sm:pb-8">
          <Link
            to="/materi-belajar"
            className="inline-flex items-center gap-1.5 text-white/90 text-sm mb-4 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Materi Belajar
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-[11px] font-semibold text-white px-2.5 py-1 rounded uppercase tracking-wide"
              style={{ backgroundColor: '#2E7D32' }}
            >
              {bab}
            </span>
            <span className="flex items-center gap-1 text-xs text-white/80">
              <Clock className="w-3.5 h-3.5" />
              {metaText}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white max-w-3xl leading-tight">
            {title}
          </h1>
          {intro && (
            <p className="text-white/90 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
              {intro}
            </p>
          )}
          {links && links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              {links.map((link, idx) => {
                const Icon = ICONS[link.type] || ICONS.default
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {link.label}
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}