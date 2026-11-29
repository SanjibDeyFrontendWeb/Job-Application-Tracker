import { Link } from 'react-router'
import Card from '../Card.jsx'
import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const categories = [
  ['Engineering', 'code'],
  ['Design', 'palette'],
  ['Data & AI', 'chart'],
  ['DevOps & Security', 'server'],
  ['Marketing', 'megaphone'],
  ['Sales', 'briefcase'],
  ['Customer Support', 'headset'],
  ['Product & Operations', 'bolt'],
]

export default function Categories({ jobs }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="Browse by field" title="Find work that fits you" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {categories.map(([name, icon], index) => {
          const count = jobs.filter((job) => job.category === name).length
          return (
            <Reveal key={name} delay={(index % 4) * 80}>
              <Link to={`/explore?category=${encodeURIComponent(name)}`} className="group block h-full">
                <Card className="h-full p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-brand-300 group-hover:shadow-lg motion-reduce:group-hover:translate-y-0">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-900 dark:text-brand-100">
                    <Icon name={icon} className="size-5" />
                  </span>
                  <h3 className="mt-4 font-semibold">{name}</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    {count > 0 ? `${count} open jobs` : 'Browse jobs'}
                  </p>
                </Card>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
