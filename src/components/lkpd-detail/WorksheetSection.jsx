export default function WorksheetSection({ number, title, children }) {
  return (
    <div className="border border-gray-200 rounded-2xl p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white text-sm font-semibold">
          {number}
        </span>
        <h2 className="font-semibold text-gray-900 text-base sm:text-lg">{title}</h2>
      </div>
      <div className="text-sm text-gray-600 leading-relaxed pl-11">{children}</div>
    </div>
  )
}