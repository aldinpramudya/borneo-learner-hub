export default function ModulOutline({ sections }) {
  return (
    <div className="flex flex-col divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
      {sections.map((section, index) => (
        <div key={section.title} className="flex items-start gap-4 p-4 sm:p-5">
          <span
            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
            style={{ backgroundColor: '#2E7D32' }}
          >
            {index + 1}
          </span>
          <div>
            <h3 className="font-medium text-gray-900 text-sm sm:text-base mb-1">
              {section.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {section.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}