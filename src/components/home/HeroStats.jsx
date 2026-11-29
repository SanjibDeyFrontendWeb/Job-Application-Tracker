import { useMemo, useState } from 'react'
import CountUp from '../CountUp.jsx'

const DAY = 24 * 60 * 60 * 1000

// Every number here is counted from the jobs that were just downloaded
function countStats(jobs, now) {
  return [
    ['Live remote jobs', jobs.length],
    ['Companies hiring', new Set(jobs.map((job) => job.company)).size],
    ['Posted in 24 hours', jobs.filter((job) => now - job.postedAt <= DAY).length],
    ['Jobs showing salary', jobs.filter((job) => job.salary).length],
  ]
}

export default function HeroStats({ jobs }) {
  const [now] = useState(() => Date.now()) // read the clock once, not on every render
  const stats = useMemo(() => countStats(jobs, now), [jobs, now])

  return (
    <div className="relative border-t border-white/15 bg-ink/60 backdrop-blur">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse border-l-4 border-lime-400 pl-4">
            <dt className="text-sm text-stone-300">{label}</dt>
            <dd className="text-3xl font-bold tabular-nums sm:text-4xl">
              {jobs.length ? <CountUp value={value} /> : '—'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
