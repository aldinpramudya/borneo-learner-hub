export default function PhotoGallery({ images }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
      {images.map((img) => (
        <div key={img.caption} className="rounded-xl overflow-hidden">
          <img
            src={img.src}
            alt={img.caption}
            className="w-full h-32 sm:h-40 object-cover hover:scale-105 transition-transform duration-300"
          />
          <p className="text-xs text-gray-400 mt-1.5">{img.caption}</p>
        </div>
      ))}
    </div>
  )
}