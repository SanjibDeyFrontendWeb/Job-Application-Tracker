import { NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/explore', label: 'Explore Jobs' },
]

function linkClass({ isActive }) {
  const base = 'rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap'
  return isActive
    ? `${base} bg-indigo-100 text-indigo-700`
    : `${base} text-slate-600 hover:bg-slate-100`
}

export default function Navbar({ userName, onLogout }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <span className="text-lg font-bold">Job Tracker</span>

        {/* On small screens the links drop to their own row */}
        <nav className="order-last flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 text-sm">
          <span className="max-w-32 truncate text-slate-500">{userName}</span>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-100"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}
