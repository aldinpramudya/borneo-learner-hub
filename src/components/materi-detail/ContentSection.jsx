export default function ContentSection({ number, title, children }) {
  return (
    <div className="border-b border-gray-100 pb-8 mb-8 last:border-0 last:pb-0 last:mb-0">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
          style={{ backgroundColor: '#2E7D32' }}
        >
          {number}
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h2>
      </div>
      <div className="text-sm sm:text-base text-gray-600 leading-relaxed space-y-4 pl-11">
        {children}
      </div>
    </div>
  )
}