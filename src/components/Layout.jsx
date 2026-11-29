import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useTheme } from '../hooks/useTheme.js'
import Navbar from './Navbar.jsx'

// Rendered once; only the <Outlet /> changes between pages
export default function Layout() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()

  // A new page should start at the top, not where the last one was scrolled
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar userName={user} onLogout={logout} theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Your data stays in this browser. Job listings from{' '}
        <a href="https://remotive.com" target="_blank" rel="noreferrer" className="underline">
          Remotive
        </a>
        .
      </footer>
    </div>
  )
}
