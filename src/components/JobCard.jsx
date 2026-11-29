import { timeAgo } from '../utils/filterJobs.js'
import Card from './Card.jsx'
import CompanyAvatar from './CompanyAvatar.jsx'
import Icon from './Icon.jsx'

// `action` is whatever button the page wants on the card
export default function JobCard({ job, action }) {
  return (
    <Card
      as="article"
      className="group relative flex h-full flex-col overflow-hidden p-5 text-stone-900 dark:text-stone-100 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5 motion-reduce:hover:translate-y-0 dark:hover:border-brand-500"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-linear-to-r from-lime-400 via-accent-500 to-brand-600 transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start gap-3">
        <CompanyAvatar name={job.company} logo={job.logo} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{job.company}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">{timeAgo(job.postedAt)}</p>
        </div>
        <span className="rounded-full bg-accent-100 px-2.5 py-1 text-xs font-medium text-accent-700 dark:bg-accent-700/25 dark:text-accent-300">
          {job.category}
        </span>
      </div>

      <h3 className="mt-4 line-clamp-2 text-lg leading-snug font-semibold break-words group-hover:text-brand-700 dark:group-hover:text-brand-300">
        {job.title}
      </h3>
      {job.role !== 'Other role' && (
        <p className="mt-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-100 px-2.5 py-1 text-xs font-bold text-brand-700 dark:bg-brand-900 dark:text-brand-100">
            <Icon name="bolt" className="size-3.5" />
            {job.role}
          </span>
        </p>
      )}

      <ul className="mt-3 space-y-1.5 text-sm text-stone-600 dark:text-stone-300">
        <li className="flex items-center gap-2">
          <Icon name="pin" />
          <span className="truncate">{job.location}</span>
        </li>
        <li className="flex items-center gap-2">
          <Icon name="briefcase" />
          <span className="truncate">
            {[job.type !== 'Not stated' && job.type, job.level !== 'Mid / not stated' && job.level]
              .filter(Boolean)
              .join(' · ') || 'Type not stated'}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <Icon name="wallet" />
          <span className="truncate">{job.salary || 'Salary not listed'}</span>
        </li>
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
          {/* Every source asks for a followable link back to its listing */}
          <a
            href={job.url}
            target="_blank"
            rel="noopener"
            aria-label={`View ${job.title} on ${job.source}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline dark:text-brand-300"
          >
            {job.source} <Icon name="external" />
          </a>
          {action}
        </div>
      </div>
    </Card>
  )
}
