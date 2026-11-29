import Button from './Button.jsx'
import Card from './Card.jsx'
import EmptyState from './EmptyState.jsx'
import JobCard from './JobCard.jsx'
import Skeleton from './Skeleton.jsx'

const gridClass = 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'

function JobSkeleton() {
  return (
    <Card>
      <div className="flex gap-3">
        <Skeleton className="size-11" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="mt-5 h-6 w-2/3" />
      <Skeleton className="mt-5 h-8 w-full" />
    </Card>
  )
}

// Handles the loading, error, empty and success states of a job list
export default function JobGrid({ jobs, loading, error, onRetry, renderAction }) {
  if (loading) {
    return (
      <div className={gridClass} role="status" aria-label="Loading jobs">
        {Array.from({ length: 6 }, (_, index) => (
          <JobSkeleton key={index} /> // placeholders never reorder, so index is fine
        ))}
      </div>
    )
  }

  return (
    <>
      {error && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
        >
          <span>{error}</span>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}

      {jobs.length > 0 ? (
        <div className={gridClass}>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} action={renderAction?.(job)} />
          ))}
        </div>
      ) : (
        !error && <EmptyState icon="🔍" title="No jobs found" message="Try a different search." />
      )}
    </>
  )
}
