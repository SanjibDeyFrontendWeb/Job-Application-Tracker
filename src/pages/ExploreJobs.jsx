import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../components/Button.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import JobFilters from '../components/JobFilters.jsx'
import JobList from '../components/JobList.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useJobs } from '../hooks/useJobs.js'
import { filterJobs, noJobFilters } from '../utils/filterJobs.js'

const PAGE = 60

export default function ExploreJobs() {
  const { jobs, loading, error, retry } = useJobs()
  const [params, setParams] = useSearchParams()
  const [limit, setLimit] = useState(PAGE)

  // Filters live in the URL, so a filtered view can be bookmarked or linked to
  const filters = useMemo(() => ({ ...noJobFilters, ...Object.fromEntries(params) }), [params])

  // Hundreds of jobs: filter again only when the jobs or the filters change
  const matches = useMemo(() => filterJobs(jobs, filters), [jobs, filters])

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const job of jobs) counts[job.category] = (counts[job.category] ?? 0) + 1
    return counts
  }, [jobs])

  // Offer only the roles that exist in the chosen category
  const roles = useMemo(() => {
    const inCategory = jobs.filter((job) => !filters.category || job.category === filters.category)
    return [...new Set(inCategory.map((job) => job.role))].sort()
  }, [jobs, filters.category])

  function changeFilter(key, value) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value && value !== noJobFilters[key]) next.set(key, value)
        else next.delete(key)
        // A role from the old category may not exist in the new one
        if (key === 'category') next.delete('role')
        return next
      },
      { replace: true },
    )
    setLimit(PAGE)
  }

  function clearFilters() {
    setParams({}, { replace: true })
    setLimit(PAGE)
  }

  const shown = matches.slice(0, limit)

  return (
    <>
      <PageHeader
        title="Explore remote jobs"
        subtitle="Live openings from Jobicy, Remote OK and Remotive. Save one to start tracking it."
      />

      <JobFilters
        filters={filters}
        roles={roles}
        onChange={changeFilter}
        onClear={clearFilters}
      />

      <CategoryChips
        selected={filters.category}
        counts={categoryCounts}
        total={jobs.length}
        onSelect={(value) => changeFilter('category', value)}
      />

      {!loading && (
        <p aria-live="polite" className="mt-8 mb-5 text-sm text-stone-500 dark:text-stone-400">
          <strong className="text-stone-900 dark:text-white">{matches.length}</strong> jobs found
          {matches.length > shown.length && `, showing ${shown.length}`}
        </p>
      )}

      <div className={loading ? 'mt-8' : ''}>
        <JobList jobs={shown} loading={loading} error={error} onRetry={retry} />
      </div>

      {matches.length > shown.length && (
        <div className="mt-12 mb-6 flex flex-wrap justify-center gap-4">
          <Button size="lg" onClick={() => setLimit((count) => count + PAGE)}>
            Load more jobs
          </Button>
          <Button variant="secondary" size="lg" onClick={() => setLimit(matches.length)}>
            Show all {matches.length}
          </Button>
        </div>
      )}
    </>
  )
}
