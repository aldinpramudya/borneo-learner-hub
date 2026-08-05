import { Link2, FileText, BookMarked } from "lucide-react";

const typeIcon = {
  web: Link2,
  pdf: FileText,
  jurnal: BookMarked,
};

const typeLabel = {
  web: "Artikel Web",
  pdf: "Dokumen PDF",
  jurnal: "Jurnal Ilmiah",
};

export default function ReferenceList({ references }) {
  return (
    <div className="flex flex-col gap-3">
      {references.map((ref) => {
        const Icon = typeIcon[ref.type] || Link2;

        return (
          <div
            key={ref.id}
            id={`reference-${ref.id}`}
            className="scroll-mt-24"
          >
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-green-200 hover:bg-green-50/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <Icon className="h-4 w-4 text-gray-500" />
              </span>

              <div className="min-w-0">
                <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  {typeLabel[ref.type] || "Sumber"}
                </p>

                <p className="text-sm font-medium leading-snug text-gray-800">
                  [{ref.id}] {ref.title}
                </p>

                {ref.source && (
                  <p className="mt-0.5 text-xs text-gray-400">
                    {ref.source}
                  </p>
                )}
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );
}