import Card from '../Card.jsx'
import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const features = [
  ['briefcase', 'A clear pipeline', 'Saved, Applied, Interview, Offer and Rejected, changed in one click.'],
  ['clock', 'Interview dates', 'Upcoming interviews sit on your dashboard in date order.'],
  ['note', 'Notes timeline', 'Record who you spoke to and what was said, with dates.'],
  ['chart', 'Response rate', 'See how many applications get a reply, so you can adjust.'],
  ['search', 'Useful filters', 'Narrow jobs by field, type, experience, region, date and salary.'],
  ['shield', 'Private by design', 'No account on a server. What you type stays in your browser.'],
]

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="What you get" title="Everything a job seeker keeps losing track of" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([icon, title, text], index) => (
          <Reveal key={title} delay={(index % 3) * 100}>
            <Card className="group h-full p-6 transition duration-300 hover:border-accent-500 hover:shadow-lg">
              <span className="grid size-11 place-items-center rounded-xl bg-accent-100 text-accent-700 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:group-hover:transform-none dark:bg-accent-700/25 dark:text-accent-300">
                <Icon name={icon} className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-stone-600 dark:text-stone-300">{text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
