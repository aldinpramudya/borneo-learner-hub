export default function SocialLinkCard({ icon: Icon, label }) {
  return (
    <a
      href="#"
      className="flex flex-col items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl py-6 hover:shadow-sm transition-shadow"
    >
      <Icon className="w-6 h-6 text-gray-700" />
      <span className="text-xs sm:text-sm font-medium text-gray-700">{label}</span>
    </a>
  )
}