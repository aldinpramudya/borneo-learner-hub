import { useState } from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { to: "/", label: "Home", end: true },
  { to: "/materi-belajar", label: "Materi Belajar" },
  { to: "/modul-ajar", label: "Modul Ajar" },
  { to: "/lkpd", label: "LKPD" },
  { to: "/glosarium", label: "Glosarium" },
  { to: "/profil-pengembang", label: "Profil Pengembang" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-4 py-2 font-medium transition-colors border-b-2 ${
      isActive
        ? "text-[#2E7D32] border-[#2E7D32]"
        : "text-[#1F2937] border-transparent hover:text-[#2E7D32]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-3 font-medium border-l-4 ${
      isActive
        ? "text-[#2E7D32] border-[#2E7D32] bg-green-50"
        : "text-[#1F2937] border-transparent hover:text-[#2E7D32]"
    }`;

  return (
    <nav className="relative bg-white border-b border-slate-100 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between md:justify-center px-4 py-3">
        {/* Menu desktop & tablet, otomatis rata tengah */}
        <div className="hidden md:flex gap-1 flex-wrap justify-center">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Tombol hamburger, hanya muncul di mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#1F2937]"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Dropdown menu mobile — melayang di atas konten, tidak mendorong layout */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-200 shadow-lg">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={mobileLinkClass}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
