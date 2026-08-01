export default function EducationItem({ period, degree, institution, isLast }) {
  return (
    <div className="relative pl-6">
      <span
        className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full"
        style={{ backgroundColor: '#2E7D32' }}
      />
      {!isLast && (
        <span className="absolute left-[4.5px] top-4 bottom-6 w-px bg-gray-200" />
      )}

      <p className="text-xs text-gray-400 mb-1">{period}</p>
      <p className="font-semibold text-gray-900 text-sm sm:text-base">{degree}</p>
      <p className="text-xs sm:text-sm text-gray-500">{institution}</p>
    </div>
  )
}