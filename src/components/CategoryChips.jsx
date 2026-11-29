import { CATEGORIES } from '../utils/classifyJob.js'

// One click to switch category. Sits on its own, below the search panel.
export default function CategoryChips({ selected, counts, total, onSelect }) {
  const chips = [['', 'All jobs', total], ...CATEGORIES.map((name) => [name, name, counts[name] ?? 0])]

  return (
    <section aria-labelledby="categories" className="mt-8">
      <h2 id="categories" className="mb-3 font-semibold">
        Browse by category
      </h2>
      <div className="flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:gap-3 md:overflow-visible md:pb-0">
        {chips.map(([value, label, count]) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === value}
            onClick={() => onSelect(value)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-1.5 pl-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 ${
              selected === value
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-stone-200 bg-white hover:border-accent-500 dark:border-stone-700 dark:bg-stone-900'
            }`}
          >
            {label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                selected === value ? 'bg-white text-brand-700' : 'bg-stone-100 dark:bg-stone-800'
              }`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
