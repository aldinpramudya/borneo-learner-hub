import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function GlosariumItem({ letter, term, category, definition }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left"
      >
        <span
          className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-white text-sm"
          style={{ backgroundColor: '#4ADE80' }}
        >
          {letter}
        </span>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-base sm:text-lg">{term}</h3>
          <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wide">
            {category}
          </p>
        </div>

        <ChevronDown
          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pl-16 sm:pl-[4.75rem]">
          <p className="text-sm text-gray-500 leading-relaxed">{definition}</p>
        </div>
      )}
    </div>
  )
}