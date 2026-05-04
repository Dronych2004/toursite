import { NavLink } from 'react-router-dom'
import { GiPalmTree, GiWaves } from 'react-icons/gi'

const navLinks = [
  { path: '/', label: 'Главная' },
  { path: '/favorites', label: 'Избранное' },
  { path: '/contacts', label: 'Контакты' },
]

function Header() {
  return (
    <header className="max-w-7xl mx-auto bg-white rounded-2xl border border-gray-200 mt-4 shadow-xl p-6 mb-8 grid grid-cols-3 items-center">
      {/* ЛЕВО - логотип */}
      <div className="flex items-center gap-2 text-2xl text-blue-500">
        <GiPalmTree />
        <GiWaves />
      </div>

      {/* ЦЕНТР */}
      <div className="text-center text-xl font-bold">Турсайт</div>

      {/* ПРАВО */}
      <nav className="flex justify-end gap-6">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? 'text-blue-500 font-bold'
                : 'text-gray-700 hover:text-blue-500 transition'
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
