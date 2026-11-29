import { Link, NavLink } from 'react-router'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

const privateLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/explore', label: 'Explore' },
]

function linkClass({ isActive }) {
  const base = 'border-b-2 px-1 py-3 text-sm font-medium whitespace-nowrap transition-colors'
  return isActive
    ? `${base} border-accent-500 text-stone-900 dark:border-lime-400 dark:text-white`
    : `${base} border-transparent text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white`
}

export default function Navbar({ userName, onLogout, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-paper/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95">
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-lime-400 via-accent-500 to-brand-600" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-4">
        <Link to="/" aria-label="Job Tracker home" className="py-3">
          <Logo />
        </Link>

        {/* On small screens the links drop to their own row */}
        {userName && (
          <nav className="order-last flex w-full gap-5 overflow-x-auto md:order-none md:w-auto">
            {privateLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="ml-auto flex items-center gap-1 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </Button>

          {userName ? (
            <>
              <span className="hidden max-w-32 truncate px-2 text-sm text-stone-500 sm:inline dark:text-stone-400">
                {userName}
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
