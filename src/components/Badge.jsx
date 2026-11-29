import { Link } from 'react-router'
import { statusDot, statusPath } from '../utils/statusStyles.js'

// Clicking a badge shows every application with the same status
export default function Badge({ status }) {
  return (
    <Link
      to={statusPath(status)}
      title={`Show all ${status} applications`}
      className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-2.5 py-0.5 text-xs font-medium hover:border-stone-400 dark:border-stone-700 dark:hover:border-stone-500"
    >
      <span className={`size-2 rounded-full ${statusDot[status]}`} />
      {status}
    </Link>
  )
}
