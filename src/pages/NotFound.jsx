import { Link, useLocation } from 'react-router'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import { useAuth } from '../hooks/useAuth.js'

// [address, icon, title, short description]
const shortcuts = [
  ['/dashboard', 'chart', 'Dashboard', 'Your pipeline at a glance'],
  ['/applications', 'briefcase', 'Applications', 'Every job you are tracking'],
  ['/explore', 'search', 'Explore jobs', 'Live remote openings'],
]

export default function NotFound() {
  const { pathname } = useLocation()
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-brand-900/10 lg:my-4 dark:border-stone-800 dark:bg-stone-900 dark:shadow-none">
      <div className="relative overflow-hidden bg-linear-to-br from-brand-900 via-brand-700 to-brand-600 px-6 py-14 text-center text-white sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#ffffff17_1px,transparent_1px)] bg-size-[22px_22px]" />
        <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full bg-lime-400/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-16 size-80 rounded-full bg-accent-500/25 blur-3xl" />

        <div className="relative animate-rise motion-reduce:animate-none">
          <p aria-hidden="true" className="bg-linear-to-r from-orange-400 via-amber-400 to-yellow-300 bg-clip-text text-8xl leading-none font-extrabold text-transparent sm:text-9xl">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-brand-100">
            The page may have moved, or the address has a typo. Your saved applications are not affected.
          </p>
          <p className="mx-auto mt-5 w-fit max-w-full rounded-full bg-white/10 px-4 py-1.5 font-mono text-sm break-all ring-1 ring-white/20">
            {pathname}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="lime" size="lg">
              Back to home
              <Icon name="arrow" />
            </Button>
            <Button to={user ? '/dashboard' : '/login'} variant="glass" size="lg">
              {user ? 'Open my dashboard' : 'Log in'}
            </Button>
          </div>
        </div>
      </div>

      <nav aria-label="Popular pages" className="p-5 sm:p-6">
        <h2 className="text-sm font-bold text-stone-500 uppercase dark:text-stone-400">Or jump to</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {shortcuts.map(([to, icon, title, text]) => (
            <li key={to}>
              <Link
                to={to}
                className="group flex h-full items-center gap-3 rounded-xl border border-stone-200 p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md motion-reduce:hover:translate-y-0 dark:border-stone-800"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white dark:bg-stone-800 dark:text-brand-300">
                  <Icon name={icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-sm text-stone-500 dark:text-stone-400">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
