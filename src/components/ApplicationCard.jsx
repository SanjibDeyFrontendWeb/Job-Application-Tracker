import { Link } from 'react-router'
import { formatDate, formatSalary } from '../utils/applications.js'
import Badge from './Badge.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import CompanyAvatar from './CompanyAvatar.jsx'
import StatusSelect from './StatusSelect.jsx'

export default function ApplicationCard({ application, onStatusChange, onDelete }) {
  const { id, company, role, status, appliedDate } = application

  return (
    <Card as="article" className="flex h-full flex-col">
      <div className="flex items-start gap-3">
        <CompanyAvatar name={company} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold">
            <Link to={`/applications/${id}`} className="hover:underline">
              {role}
            </Link>
          </h2>
          <p className="truncate text-sm text-slate-500 dark:text-slate-400">{company}</p>
        </div>
        <Badge status={status} />
      </div>

      <dl className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
        <div className="flex gap-2">
          <dt className="text-slate-500 dark:text-slate-400">Applied:</dt>
          <dd>{formatDate(appliedDate)}</dd>
        </div>
        <div>
          <dt className="sr-only">Salary</dt>
          <dd>{formatSalary(application)}</dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <StatusSelect
          label={`Status for ${role} at ${company}`}
          value={status}
          onChange={(next) => onStatusChange(id, next)}
        />
        <div className="flex gap-1">
          <Button to={`/applications/${id}/edit`} variant="ghost" size="sm">
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 dark:text-red-400"
            onClick={() => onDelete(application)}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  )
}
