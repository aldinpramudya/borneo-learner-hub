const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function AlphabetFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange('Semua')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          active === 'Semua' ? 'text-white' : 'text-gray-600 border border-gray-200 hover:bg-gray-50'
        }`}
        style={active === 'Semua' ? { backgroundColor: '#2E7D32' } : {}}
      >
        Semua
      </button>

      {letters.map((letter) => (
        <button
          key={letter}
          type="button"
          onClick={() => onChange(letter)}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-sm font-medium transition-colors ${
            active === letter
              ? 'text-white'
              : 'text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
          style={active === letter ? { backgroundColor: '#2E7D32' } : {}}
        >
          {letter}
        </button>
      ))}
    </div>
  )
}