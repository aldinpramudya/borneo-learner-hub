export default function FastFacts({ facts }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5"
        >
          <p className="text-[11px] text-gray-400 uppercase tracking-wide mb-1">
            {fact.label}
          </p>
          <p className="font-semibold text-gray-900 text-sm sm:text-base leading-snug">
            {fact.value}
          </p>
        </div>
      ))}
    </div>
  )
}