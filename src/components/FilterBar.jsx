import { STATUSES } from '../utils/applications.js'
import { statusDot } from '../utils/statusStyles.js'
import SearchInput from './SearchInput.jsx'

const tabs = ['All', ...STATUSES]

// Fully controlled: every value lives in the parent (state lifted up)
export default function FilterBar({
  status,
  counts,
  search,
  sort,
  onStatusChange,
  onSearchChange,
  onSortChange,
}) {
  return (
    <div className="mb-4 space-y-3">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={status === tab}
            onClick={() => onStatusChange(tab)}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm font-medium transition-colors ${
              status === tab
                ? 'border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900'
                : 'border-stone-300 bg-white hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900'
            }`}
          >
            {tab !== 'All' && <span className={`size-2 rounded-full ${statusDot[tab]}`} />}
            {tab}
            <span className="tabular-nums opacity-60">{counts[tab]}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput
          label="Search by company"
          placeholder="Search by company"
          value={search}
          onChange={onSearchChange}
          className="flex-1"
        />
        <select
          aria-label="Sort by date"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          className="h-10 rounded-md border border-stone-300 bg-white px-3 text-sm dark:border-stone-700 dark:bg-stone-900"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
    </div>
  )
}
