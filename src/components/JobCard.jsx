import CompanyAvatar from './CompanyAvatar.jsx'
import Icon from './Icon.jsx'

// One listing as a row. `action` is whatever button the page wants beside it.
export default function JobCard({ job, action }) {
  const details = [job.company, job.location, job.type, job.salary].filter(Boolean)

  return (
    <article className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 gap-3">
        <CompanyAvatar name={job.company} logo={job.logo} />
        <div className="min-w-0">
          <h3 className="font-semibold break-words">{job.title}</h3>
          <p className="text-sm text-stone-500 capitalize dark:text-stone-400">
            {details.join(' · ')}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2">
        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${job.title} on Remotive`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-brand-700 hover:underline dark:text-brand-300"
        >
          View <Icon name="external" />
        </a>
        {action}
      </div>
    </article>
  )
}
