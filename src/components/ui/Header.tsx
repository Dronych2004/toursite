import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { GiPalmTree, GiWaves } from 'react-icons/gi'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'

const navLinks = [
  { path: '/', label: 'Главная' },
  { path: '/favorites', label: 'Избранное' },
  { path: '/contacts', label: 'Контакты' },
]

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="max-w-7xl mx-auto bg-white rounded-2xl border border-gray-200 mt-4 shadow-xl p-6 mb-8 grid grid-cols-3 items-center">
      {/* ЛЕВО */}
      <div className="flex items-center gap-2 text-2xl text-blue-500">
        <GiPalmTree />
        <GiWaves />
      </div>

      {/* ЦЕНТР */}
      <div className="text-center text-xl font-bold">Турсайт</div>

      {/* ДЕСКТОП МЕНЮ */}
      <nav className="hidden md:flex justify-end gap-6">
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

      {/* БУРГЕР КНОПКА */}
      <div className="md:hidden flex justify-end">
        <button onClick={() => setOpen(!open)}>
          {open ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
        </button>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      {open && (
        <div className="md:hidden col-span-3 mt-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? 'text-blue-500 font-bold' : 'text-gray-700'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

export default Header
