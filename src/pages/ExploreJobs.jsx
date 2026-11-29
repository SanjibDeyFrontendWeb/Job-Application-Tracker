import { useMemo, useState } from 'react'
import FormInput from '../components/FormInput.jsx'
import JobList from '../components/JobList.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { useJobs } from '../hooks/useJobs.js'
import { filterJobs } from '../utils/filterJobs.js'

export default function ExploreJobs() {
  const { jobs, loading, error, retry } = useJobs()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => [...new Set(jobs.map((job) => job.category))].sort(), [jobs])
  const matches = filterJobs(jobs, query, category)

  return (
    <>
      <PageHeader
        title="Explore jobs"
        subtitle="Remote openings from Remotive. Save one and it appears in your applications."
      />

      <div className="mb-3 grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_16rem]">
        <SearchInput
          label="Search jobs"
          placeholder="Search title, company or place"
          value={query}
          onChange={setQuery}
        />
        <FormInput
          label="Category"
          as="select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </FormInput>
      </div>

      {!loading && (
        <p aria-live="polite" className="mb-3 text-sm text-stone-500 dark:text-stone-400">
          {matches.length} of {jobs.length} openings
        </p>
      )}

      <JobList jobs={matches} loading={loading} error={error} onRetry={retry} />
    </>
  )
}
