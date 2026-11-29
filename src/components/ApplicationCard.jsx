import { Link } from 'react-router'
import { formatDate, formatSalary } from '../utils/applications.js'
import { statusDot } from '../utils/statusStyles.js'
import Badge from './Badge.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import CompanyAvatar from './CompanyAvatar.jsx'
import Icon from './Icon.jsx'
import StatusSelect from './StatusSelect.jsx'

export default function ApplicationCard({ application, onStatusChange, onDelete }) {
  const { id, company, role, status, appliedDate, interviewDate } = application

  const details = [
    ['clock', appliedDate ? `Applied ${formatDate(appliedDate)}` : 'Not applied yet'],
    ['wallet', formatSalary(application)],
    ['bell', interviewDate ? `Interview ${formatDate(interviewDate)}` : 'No interview date'],
  ]

  return (
    <Card
      as="article"
      className="relative flex h-full flex-col overflow-hidden p-5 pt-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0"
    >
      {/* The top edge takes the colour of the status */}
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${statusDot[status]}`} />

      <div className="flex items-center gap-3">
        <CompanyAvatar name={company} />
        <p className="min-w-0 flex-1 truncate font-medium">{company}</p>
        <Badge status={status} />
      </div>

      <h2 className="mt-4 text-lg leading-snug font-bold break-words">
        <Link to={`/applications/${id}`} className="hover:text-brand-600 hover:underline dark:hover:text-brand-300">
          {role}
        </Link>
      </h2>

      <ul className="mt-3 space-y-2 text-sm text-stone-600 dark:text-stone-300">
        {details.map(([icon, text]) => (
          <li key={icon} className="flex items-center gap-2">
            <Icon name={icon} />
            <span className="truncate">{text}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
          <StatusSelect
            label={`Status for ${role} at ${company}`}
            value={status}
            onChange={(next) => onStatusChange(id, next)}
          />
          <div className="flex gap-1">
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
        </div>
      </div>
    </Card>
  )
}
