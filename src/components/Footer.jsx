import { Link } from 'react-router'
import { sources } from '../utils/jobSources.js'
import Logo from './Logo.jsx'

const pages = [
  ['/', 'Home'],
  ['/dashboard', 'Dashboard'],
  ['/applications', 'Applications'],
  ['/explore', 'Explore jobs'],
]

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-stone-500 dark:text-stone-400">
            A private place to run your job hunt. Your data stays in this browser.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold">Pages</h2>
          <ul className="mt-3 space-y-2">
            {pages.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-stone-500 hover:text-brand-600 dark:text-stone-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Job data from</h2>
          <ul className="mt-3 space-y-2">
            {sources.map((source) => (
              <li key={source.name}>
                <a
                  href={source.site}
                  target="_blank"
                  rel="noopener"
                  className="text-stone-500 hover:text-brand-600 dark:text-stone-400"
                >
                  {source.name}
                </a>
              </li>
            ))}
            <li className="text-stone-500 dark:text-stone-400">Photos from Unsplash</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
