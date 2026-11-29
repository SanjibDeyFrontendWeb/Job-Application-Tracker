import { Link } from 'react-router'
import { statusDot, statusPath, statusTint } from '../utils/statusStyles.js'

// One stage of the pipeline. The whole box is a link to that filtered list.
export default function StatBox({ status, value }) {
  return (
    <Link
      to={statusPath(status)}
      aria-label={`${value} ${status}: show these applications`}
      className={`group block p-4 transition duration-200 hover:brightness-95 dark:hover:brightness-125 ${statusTint[status]}`}
    >
      <span className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
        <span className={`size-2 rounded-full ${statusDot[status]}`} />
        {status}
      </span>
      <span className="mt-2 block text-3xl font-semibold tabular-nums">{value}</span>
      <span className="mt-1 block text-xs font-medium text-brand-700 group-hover:underline dark:text-brand-300">
        View list →
      </span>
    </Link>
  )
}
