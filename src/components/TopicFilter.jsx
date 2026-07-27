import { useState } from 'react'

export default function TopicFilter({ topics }) {
  const [active, setActive] = useState(topics[0])

  return (
    <div className="flex flex-wrap gap-2">
      {topics.map((topic) => {
        const isActive = topic === active
        return (
          <button
            key={topic}
            type="button"
            onClick={() => setActive(topic)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              isActive
                ? 'text-white border-transparent'
                : 'text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
            style={isActive ? { backgroundColor: '#2E7D32' } : {}}
          >
            {topic}
          </button>
        )
      })}
    </div>
  )
}