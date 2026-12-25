import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-1 px-4 py-3"
      >
        <NavLink to="/" className="mr-4 flex items-center gap-2 text-lg font-bold text-slate-900">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19h5v-5h5v-5h4" />
            </svg>
          </span>
          Step by Step
        </NavLink>
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/browse" className={linkClass}>
          Browse
        </NavLink>
        <NavLink to="/add" className={linkClass}>
          Add a place
        </NavLink>
        <NavLink to="/profile" className={linkClass}>
          Profile
        </NavLink>
      </nav>
    </header>
  )
}