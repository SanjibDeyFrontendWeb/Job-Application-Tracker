import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useTheme } from '../hooks/useTheme.js'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

// Rendered once; only the <Outlet /> changes between pages
export default function Layout() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()

  // A new page should start at the top, not where the last one was scrolled
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  // The home page has full-width sections; other pages sit in a centred column
  const width = pathname === '/' ? '' : 'mx-auto max-w-6xl px-4 py-8'

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar userName={user} onLogout={logout} theme={theme} onToggleTheme={toggleTheme} />
      <main className={`w-full flex-1 ${width}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
