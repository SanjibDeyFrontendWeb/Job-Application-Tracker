import { Link } from 'react-router'
import { formatDate, formatSalary } from '../utils/applications.js'
import Badge from './Badge.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import CompanyAvatar from './CompanyAvatar.jsx'
import Icon from './Icon.jsx'
import StatusSelect from './StatusSelect.jsx'

export default function ApplicationCard({ application, onStatusChange, onDelete }) {
  const { id, company, role, status, appliedDate } = application
  const applied = appliedDate ? `Applied ${formatDate(appliedDate)}` : 'Not applied yet'

  return (
    <Card as="article" className="flex flex-col gap-4 p-4 md:flex-row md:items-center">
      <div className="flex min-w-0 flex-1 gap-3">
        <CompanyAvatar name={company} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="min-w-0 font-semibold break-words">
              <Link to={`/applications/${id}`} className="hover:underline">
                {role}
              </Link>
            </h2>
            <Badge status={status} />
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {[company, applied, formatSalary(application)].join(' · ')}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-1">
        <StatusSelect
          label={`Status for ${role} at ${company}`}
          value={status}
          onChange={(next) => onStatusChange(id, next)}
        />
        <Button to={`/applications/${id}/edit`} variant="ghost" size="sm" aria-label={`Edit ${role} at ${company}`}>
          <Icon name="pencil" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label={`Delete ${role} at ${company}`}
          onClick={() => onDelete(application)}
        >
          <Icon name="trash" />
        </Button>
      </div>
    </Card>
  )
}
