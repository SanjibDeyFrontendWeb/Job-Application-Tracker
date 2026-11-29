import { STATUSES } from '../utils/applications.js'
import FormInput from './FormInput.jsx'

// Fully controlled: the filter values live in the parent (state lifted up)
export default function FilterBar({ filters, onChange }) {
  const update = (key) => (event) => onChange({ ...filters, [key]: event.target.value })

  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
      <FormInput
        label="Search by company"
        type="search"
        placeholder="e.g. Infosys"
        value={filters.search}
        onChange={update('search')}
      />
      <FormInput label="Status" as="select" value={filters.status} onChange={update('status')}>
        <option value="All">All statuses</option>
        {STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </FormInput>
      <FormInput label="Sort by date" as="select" value={filters.sort} onChange={update('sort')}>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </FormInput>
    </div>
  )
}
