export default function Citation({ number }) {
  return (
    <a
      href={`#reference-${number}`}
      className="
        align-super
        text-[11px]
        text-emerald-600
        font-semibold
        hover:text-emerald-700
        hover:underline
        transition
      "
    >
      [{number}]
    </a>
  );
}