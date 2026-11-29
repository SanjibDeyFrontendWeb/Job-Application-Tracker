import { Link } from 'react-router'
import { CATEGORIES } from '../utils/classifyJob.js'
import { sources } from '../utils/jobSources.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

const columns = [
  [
    'Product',
    [
      ['/', 'Home'],
      ['/dashboard', 'Dashboard'],
      ['/applications', 'Applications'],
      ['/applications/new', 'Add application'],
    ],
  ],
  [
    'Find jobs',
    [
      ['/explore', 'All remote jobs'],
      ['/explore?category=Engineering', 'Engineering'],
      ['/explore?category=Design', 'Design'],
      ['/explore?category=Marketing', 'Marketing'],
    ],
  ],
]

const year = new Date().getFullYear()
const fields = CATEGORIES.filter((name) => name !== 'Other')

const linkClass =
  'group inline-flex items-center gap-2 text-stone-300 transition hover:translate-x-1 hover:text-lime-400'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      {/* Scrolling strip of fields. The list is doubled so the loop has no gap. */}
      <div className="-rotate-1 bg-lime-400 py-3 text-ink">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex">
              {fields.map((name) => (
                <li key={name} className="flex items-center gap-6 pr-6 text-lg font-bold whitespace-nowrap uppercase">
                  {name}
                  <Icon name="bolt" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo onDark />
            <p className="mt-4 max-w-xs text-2xl leading-snug font-semibold">
              Run your job hunt like a <span className="text-accent-500">project</span>, not a guess.
            </p>
            <p className="mt-3 max-w-xs text-sm text-stone-400">
              No server and no sign-up. Your data stays in this browser.
            </p>
          </div>

          {columns.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-sm font-bold text-stone-500 uppercase">{title}</h2>
              <ul className="mt-4 space-y-3">
                {links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className={linkClass} onClick={() => window.scrollTo({ top: 0 })}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-bold text-stone-500 uppercase">Job data from</h2>
            <ul className="mt-4 space-y-3">
              {sources.map((source) => (
                <li key={source.name}>
                  <a href={source.site} target="_blank" rel="noopener" className={linkClass}>
                    {source.name} <Icon name="external" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-stone-400">
          <p>© {year} Job Tracker. Photos from Unsplash.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-semibold text-white transition hover:-translate-y-1 hover:border-lime-400 hover:bg-lime-400 hover:text-ink"
          >
            Back to top <Icon name="up" />
          </button>
        </div>

        {/* Oversized wordmark. SVG's textLength spreads the letters across the
            full width of the container at every screen size. */}
        <svg viewBox="0 0 1000 170" aria-hidden="true" className="mt-8 mb-6 block w-full select-none">
          <defs>
            <linearGradient id="footer-word" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#ff6900" />
              <stop offset="0.5" stopColor="#ffb900" />
              <stop offset="1" stopColor="#ffdf20" />
            </linearGradient>
          </defs>
          <text
            x="4"
            y="135"
            textLength="992"
            lengthAdjust="spacing"
            fill="url(#footer-word)"
            className="text-[150px] font-bold"
          >
            Job Tracker
          </text>
        </svg>
      </div>
    </footer>
  )
}
