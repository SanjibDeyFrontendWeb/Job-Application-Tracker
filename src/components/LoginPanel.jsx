import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

const benefits = [
  ['chart', 'See your progress', 'Pipeline counts and response rate on one dashboard.'],
  ['bell', 'Stay ready for interviews', 'Upcoming dates are listed, soonest first.'],
  ['bookmark', 'Save jobs in one click', 'Add live remote openings straight to your tracker.'],
]

const stages = ['Saved', 'Applied', 'Interview', 'Offer']

// The coloured half of the login card: what you get once you are in
export default function LoginPanel({ className = '' }) {
  return (
    <aside className={`relative overflow-hidden bg-linear-to-br from-brand-900 via-brand-700 to-brand-600 p-10 text-white xl:p-12 ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#ffffff17_1px,transparent_1px)] bg-size-[22px_22px]" />
      <div aria-hidden="true" className="absolute -top-24 -right-20 size-72 rounded-full bg-lime-400/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-28 -left-20 size-80 rounded-full bg-accent-500/25 blur-3xl" />

      <Reveal className="relative flex h-full flex-col">
        <p className="text-sm font-bold text-lime-400">Your job search, organised</p>
        <h2 className="mt-2 text-3xl leading-tight font-bold xl:text-4xl">
          Every application in one calm place.
        </h2>

        <ul className="mt-8 space-y-5">
          {benefits.map(([icon, title, text]) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Icon name={icon} className="size-5 text-lime-400" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-brand-100">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <ol aria-label="Application stages" className="mt-auto flex flex-wrap items-center gap-2 pt-10 text-sm font-medium">
          {stages.map((stage, index) => (
            <li key={stage} className="flex items-center gap-2">
              {index > 0 && <Icon name="arrow" className="size-3.5 text-brand-300" />}
              <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">{stage}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </aside>
  )
}
