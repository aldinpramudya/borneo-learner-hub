import { BookOpen, Video, Image as ImageIcon } from 'lucide-react'

const navItems = [
  { href: '#materi', label: 'Materi', icon: BookOpen },
  { href: '#video', label: 'Video Pembelajaran', icon: Video },
  { href: '#galeri', label: 'Galeri Gambar', icon: ImageIcon },
]

export default function DetailSidebar() {
  return (
    <nav className="sticky top-24 flex flex-col gap-1 bg-white border border-gray-200 rounded-2xl p-3">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 py-2">
        Navigasi Materi
      </p>
      {navItems.map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-[#2E7D32] transition-colors"
          >
            <Icon className="w-4 h-4" />
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}