import { Link, NavLink } from 'react-router'
import Button from './Button.jsx'

const privateLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/explore', label: 'Explore Jobs' },
]

function linkClass({ isActive }) {
  const base = 'rounded-lg px-2 py-2 text-sm sm:px-3 font-medium whitespace-nowrap transition-colors'
  return isActive
    ? `${base} bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300`
    : `${base} text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800`
}

export default function Navbar({ userName, onLogout, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-sm text-white">
            JT
          </span>
          <span className="hidden min-[400px]:inline">Job Tracker</span>
        </Link>

        {/* On small screens the links drop to their own scrollable row */}
        {userName && (
          <nav className="order-last flex w-full gap-1 overflow-x-auto md:order-none md:w-auto">
            {privateLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="ml-auto flex items-center gap-2 text-sm">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </Button>

          {userName ? (
            <>
              <span className="hidden max-w-32 truncate text-slate-500 sm:inline dark:text-slate-400">
                Hi, {userName}
              </span>
              <Button variant="secondary" size="sm" onClick={onLogout}>
                Log out
              </Button>
            </>
          ) : (
            <Button to="/login" size="sm">
              Log in
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
