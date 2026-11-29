import Card from './Card.jsx'
import CompanyAvatar from './CompanyAvatar.jsx'

// `action` is whatever button the page wants under the job
export default function JobCard({ job, action }) {
  const details = [job.location, job.type, job.salary].filter(Boolean)

  return (
    <Card as="article" className="flex h-full flex-col">
      <div className="flex gap-3">
        <CompanyAvatar name={job.company} logo={job.logo} />
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-semibold">{job.title}</h3>
          <p className="truncate text-sm text-slate-500 dark:text-slate-400">{job.company}</p>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2 text-xs">
        {details.map((detail) => (
          <li
            key={detail}
            className="max-w-full truncate rounded-full bg-slate-100 px-2.5 py-1 capitalize dark:bg-slate-800"
          >
            {detail}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          View on Remotive ↗
        </a>
        {action}
      </div>
    </Card>
  )
}
