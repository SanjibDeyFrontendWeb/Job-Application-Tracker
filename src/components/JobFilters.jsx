import { LEVELS, REGIONS, TYPES } from '../utils/classifyJob.js'
import Card from './Card.jsx'
import FormInput from './FormInput.jsx'
import Icon from './Icon.jsx'
import SearchInput from './SearchInput.jsx'

const postedOptions = [
  ['', 'Any time'],
  ['1', 'Last 24 hours'],
  ['7', 'Last 7 days'],
  ['30', 'Last 30 days'],
]

const withAny = (label, values) => [['', label], ...values.map((value) => [value, value])]

// The top filter panel. It only shows values and reports changes.
export default function JobFilters({ filters, roles, onChange, onClear }) {
  const select = (key, label, options) => (
    <FormInput
      label={label}
      as="select"
      value={filters[key]}
      onChange={(event) => onChange(key, event.target.value)}
    >
      {options.map(([value, text]) => (
        <option key={value} value={value}>
          {text}
        </option>
      ))}
    </FormInput>
  )

  // Chips for every filter in use, so each can be removed with one click
  const active = [
    ['q', filters.q && `“${filters.q}”`],
    ['category', filters.category],
    ['role', filters.role],
    ['type', filters.type],
    ['level', filters.level],
    ['region', filters.region],
    ['posted', postedOptions.find(([value]) => value && value === filters.posted)?.[1]],
    ['salary', filters.salary && 'Salary listed'],
  ].filter(([, text]) => text)

  return (
    <Card className="space-y-4 p-4 shadow-sm sm:p-5">
      <SearchInput
        label="Search jobs"
        placeholder="Search by title, company or place"
        value={filters.q}
        onChange={(value) => onChange('q', value)}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {select('role', 'Job role', withAny('All roles', roles))}
        {select('type', 'Job type', withAny('Any type', TYPES))}
        {select('level', 'Experience', withAny('Any level', LEVELS))}
        {select('region', 'Region', withAny('Any region', REGIONS))}
        {select('posted', 'Posted', postedOptions)}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={filters.salary === '1'}
            onChange={(event) => onChange('salary', event.target.checked ? '1' : '')}
            className="size-4 accent-brand-600"
          />
          Only jobs that list a salary
        </label>
        <label className="flex items-center gap-2 text-sm">
          Sort by
          <select
            value={filters.sort}
            onChange={(event) => onChange('sort', event.target.value)}
            className="h-9 rounded-md border border-stone-300 bg-white px-2 dark:border-stone-700 dark:bg-stone-950"
          >
            <option value="newest">Newest</option>
            <option value="salary">Highest salary (USD)</option>
          </select>
        </label>
      </div>

      {active.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
          {active.map(([key, text]) => (
            <button
              key={key}
              type="button"
              aria-label={`Remove filter ${text}`}
              onClick={() => onChange(key, '')}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700 hover:bg-brand-100 dark:bg-brand-900 dark:text-brand-100"
            >
              {text} <Icon name="close" className="size-3.5" />
            </button>
          ))}
          <button type="button" onClick={onClear} className="text-sm font-medium underline">
            Clear all
          </button>
        </div>
      )}
    </Card>
  )
}
