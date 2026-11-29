import { Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import Navbar from './Navbar.jsx'

export default function Layout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar userName={user} onLogout={logout} />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
