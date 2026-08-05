export default function LocationMap({
  title,
  address,
  embedUrl,
  googleMapsUrl,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="p-5 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          📍 {title}
        </h2>

        <p className="mt-2 text-sm sm:text-base text-gray-600">
          {address}
        </p>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center rounded-lg bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
        >
          Buka di Google Maps
        </a>
      </div>

      {/* Google Maps */}
      <div className="h-[300px] sm:h-[400px] lg:h-[500px] w-full">
        <iframe
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          title={title}
        />
      </div>
    </section>
  )
}