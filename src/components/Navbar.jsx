import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-colors ${
      isActive ? "bg-purple-600 text-white" : "text-gray-300 hover:bg-slate-700"
    }`;

  return (
    <nav className="flex gap-2 p-4 bg-white border-b border-slate-700">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/materi-belajar" className={linkClass}>
        Materi Belajar
      </NavLink>
      <NavLink to="/modul-ajar" className={linkClass}>
        Modul Ajar
      </NavLink>
      <NavLink to="/lkpd" className={linkClass}>
        LKPD
      </NavLink>
      <NavLink to="/glosarium" className={linkClass}>
        Glosarium
      </NavLink>
      <NavLink to="/profil-pengembang" className={linkClass}>
        Profil Pengembang
      </NavLink>
    </nav>
  );
}
