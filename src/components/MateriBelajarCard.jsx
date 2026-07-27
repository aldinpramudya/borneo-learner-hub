import { ArrowRight } from 'lucide-react'

export default function MateriBelajarCard({
  image,
  category,
  categoryColor,
  bab,
  metaIcon,
  metaText,
  title,
  description,
  avatars,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-40 sm:h-44">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className="text-[10px] font-semibold text-white px-2 py-1 rounded uppercase tracking-wide"
            style={{ backgroundColor: categoryColor }}
          >
            {category}
          </span>
          <span className="text-[10px] font-semibold text-gray-700 bg-white px-2 py-1 rounded">
            {bab}
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
          {metaIcon}
          {metaText}
        </span>

        <h3 className="font-semibold text-gray-900 mb-1.5 text-sm sm:text-base leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mb-4 flex-1 leading-relaxed">
          {description}
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex -space-x-2">
            {avatars.map((avatar) => (
              <div
                key={avatar.label}
                className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-semibold text-white"
                style={{ backgroundColor: avatar.color }}
              >
                {avatar.label}
              </div>
            ))}
          </div>
          <a
            href="#"
            className="flex items-center gap-1 text-xs sm:text-sm font-medium"
            style={{ color: '#2E7D32' }}
          >
            Lihat Materi
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}