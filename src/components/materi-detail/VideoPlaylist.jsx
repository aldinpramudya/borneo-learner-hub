import { useState } from 'react'
import { Play } from 'lucide-react'

// Ambil ID video dari berbagai format URL YouTube (youtu.be/, watch?v=, dst)
function getYoutubeId(url) {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([^&?/]+)/
  )
  return match ? match[1] : null
}

export default function VideoPlaylist({ videos }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeVideo = videos[activeIndex]
  const activeId = getYoutubeId(activeVideo.url)

  return (
    <div className="flex flex-col gap-4">
      {/* Player video yang sedang aktif */}
      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
        <iframe
          key={activeId}
          src={`https://www.youtube.com/embed/${activeId}`}
          title={activeVideo.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <p className="font-semibold text-gray-900 text-sm sm:text-base">{activeVideo.title}</p>

      {/* Daftar video (playlist) */}
      <div className="flex flex-col gap-2">
        {videos.map((video, index) => {
          const videoId = getYoutubeId(video.url)
          const isActive = index === activeIndex
          return (
            <button
              key={video.url}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-3 p-2 rounded-xl text-left transition-colors ${
                isActive ? 'bg-green-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="relative shrink-0 w-24 sm:w-28 h-16 sm:h-[4.5rem] rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <Play className="w-5 h-5 text-white" fill="white" />
                </div>
              </div>
              <div className="min-w-0">
                <p
                  className={`text-xs sm:text-sm font-medium leading-snug line-clamp-2 ${
                    isActive ? 'text-[#2E7D32]' : 'text-gray-700'
                  }`}
                >
                  {video.title}
                </p>
                {video.duration && (
                  <p className="text-xs text-gray-400 mt-0.5">{video.duration}</p>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}