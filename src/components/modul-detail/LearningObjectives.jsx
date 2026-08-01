import { CheckCircle2 } from 'lucide-react'

export default function LearningObjectives({ objectives }) {
  return (
    <div className="bg-green-50 border border-green-100 rounded-2xl p-5 sm:p-6">
      <h2 className="font-semibold text-gray-900 mb-3">Tujuan Pembelajaran</h2>
      <ul className="flex flex-col gap-2.5">
        {objectives.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5" style={{ color: '#2E7D32' }} />
            <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}