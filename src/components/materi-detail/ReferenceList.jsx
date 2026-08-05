import { Link2, FileText, BookMarked } from 'lucide-react'

const typeIcon = { web: Link2, pdf: FileText, jurnal: BookMarked }
const typeLabel = { web: 'Artikel Web', pdf: 'Dokumen PDF', jurnal: 'Jurnal Ilmiah' }

export default function ReferenceList({ references }) {
  return (
    <div className="flex flex-col gap-3">
      {references.map((ref) => {
        const Icon = typeIcon[ref.type] || Link2
        return (
          <a
            key={ref.title}
            href={ref.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl hover:border-green-200 hover:bg-green-50/40 transition-colors"
          >
            <span className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-gray-100">
              <Icon className="w-4 h-4 text-gray-500" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
                {typeLabel[ref.type] || 'Sumber'}
              </p>
              <p className="text-sm font-medium text-gray-800 leading-snug">{ref.title}</p>
              {ref.source && <p className="text-xs text-gray-400 mt-0.5">{ref.source}</p>}
            </div>
          </a>
        )
      })}
    </div>
  )
}