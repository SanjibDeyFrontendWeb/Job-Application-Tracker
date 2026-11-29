import { Link } from 'react-router'
import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

// Each field gets its own colour. The text colour is chosen to stay readable.
const categories = [
  ['Engineering', 'code', 'bg-cobalt text-white'],
  ['Design', 'palette', 'bg-carnation text-white'],
  ['Data & AI', 'chart', 'bg-acai text-white'],
  ['DevOps & Security', 'server', 'bg-brand-600 text-white'],
  ['Marketing', 'megaphone', 'bg-accent-500 text-ink'],
  ['Sales', 'briefcase', 'bg-ink text-white dark:ring-1 dark:ring-white/20'],
  ['Customer Support', 'headset', 'bg-macaw text-ink'],
  ['Product & Operations', 'bolt', 'bg-lime-400 text-ink'],
]

export default function Categories({ jobs }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionTitle eyebrow="Browse by field" title="Find work that fits you" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {categories.map(([name, icon, colors], index) => {
          const count = jobs.filter((job) => job.category === name).length
          return (
            <Reveal key={name} delay={(index % 4) * 80}>
              <Link
                to={`/explore?category=${encodeURIComponent(name)}`}
                className={`group relative flex h-48 flex-col justify-between overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl motion-reduce:hover:translate-y-0 ${colors}`}
              >
                {/* A circle that floods the card, a big faded icon and a light sweep */}
                <span aria-hidden="true" className="absolute -top-10 -right-10 size-28 rounded-full bg-white/15 transition-transform duration-700 group-hover:scale-[4]" />
                <span aria-hidden="true" className="absolute -right-5 -bottom-5 opacity-15 transition duration-500 group-hover:scale-125 group-hover:-rotate-12 group-hover:opacity-30">
                  <Icon name={icon} className="size-32" />
                </span>
                <span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 transition-[left] duration-700 group-hover:left-[130%] motion-reduce:hidden" />

                <span className="relative grid size-12 place-items-center rounded-2xl bg-white/90 text-ink transition duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon name={icon} className="size-6" />
                </span>
                <span className="relative">
                  <span className="block text-lg leading-tight font-bold">{name}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm font-medium">
                    {count > 0 ? `${count} open jobs` : 'Browse jobs'}
                    <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                </span>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
