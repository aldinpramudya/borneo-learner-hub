import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

export default function MateriCard({
  image,
  category,
  categoryColor,
  title,
  description,
  duration,
  slug,
}) {
  return (
    <Link to={`/materi-belajar/${slug}`} className="block h-full">
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
        <div className="relative h-36 sm:h-40">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>

        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mb-4 flex-1">
            {description}
          </p>

          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="w-3.5 h-3.5" />
              {duration}
            </span>
            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
              style={{ backgroundColor: "#2E7D3220", color: "#2E7D32" }}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}