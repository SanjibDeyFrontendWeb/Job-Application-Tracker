import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

// [icon, title, text, resting icon colour, colour that floods the card on hover]
const features = [
  ['briefcase', 'A clear pipeline', 'Saved, Applied, Interview, Offer and Rejected, changed in one click.', 'bg-brand-600 text-white', 'bg-brand-600 text-white'],
  ['clock', 'Interview dates', 'Upcoming interviews sit on your dashboard in date order.', 'bg-accent-500 text-ink', 'bg-accent-500 text-ink'],
  ['note', 'Notes timeline', 'Record who you spoke to and what was said, with dates.', 'bg-cobalt text-white', 'bg-cobalt text-white'],
  ['chart', 'Response rate', 'See how many applications get a reply, so you can adjust.', 'bg-lime-400 text-ink', 'bg-lime-400 text-ink'],
  ['search', 'Useful filters', 'Narrow jobs by field, type, experience, region, date and salary.', 'bg-carnation text-white', 'bg-carnation text-white'],
  ['shield', 'Private by design', 'No account on a server. What you type stays in your browser.', 'bg-acai text-white', 'bg-acai text-white'],
]

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionTitle eyebrow="What you get" title="Everything a job seeker keeps losing track of" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([icon, title, text, iconColor, floodColor], index) => (
          <Reveal key={title} delay={(index % 3) * 100}>
            <article className="group relative isolate h-full overflow-hidden rounded-3xl border border-stone-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl motion-reduce:hover:translate-y-0 dark:border-stone-800 dark:bg-stone-900">
              {/* Grows from behind the icon until it fills the card */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 -z-10 transition-[clip-path] duration-500 [clip-path:circle(0%_at_3.25rem_3.25rem)] group-hover:[clip-path:circle(150%_at_3.25rem_3.25rem)] motion-reduce:transition-none ${floodColor}`}
              />
              <span
                className={`grid size-13 place-items-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:-rotate-12 group-hover:bg-white group-hover:text-ink motion-reduce:group-hover:transform-none ${iconColor}`}
              >
                <Icon name={icon} className="size-6" />
              </span>
              {/* The text takes the flood's own colour, so it stays readable */}
              <div className={`mt-5 transition-colors duration-300 ${floodColor.includes('text-white') ? 'group-hover:text-white' : 'group-hover:text-ink'}`}>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 opacity-80 group-hover:opacity-100">{text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
