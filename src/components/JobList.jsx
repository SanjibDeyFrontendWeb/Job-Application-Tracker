import Button from './Button.jsx'
import Card from './Card.jsx'
import EmptyState from './EmptyState.jsx'
import JobCard from './JobCard.jsx'
import SaveJobButton from './SaveJobButton.jsx'
import Skeleton from './Skeleton.jsx'

const listClass = 'divide-y divide-stone-200 overflow-hidden dark:divide-stone-800'

function JobSkeleton() {
  return (
    <div className="flex items-center gap-3 p-4">
      <Skeleton className="size-10" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3 max-w-sm" />
        <Skeleton className="h-3 w-1/3 max-w-xs" />
      </div>
      <Skeleton className="h-8 w-16" />
    </div>
  )
}

// Handles the loading, error, empty and success states of a job list
export default function JobList({ jobs, loading, error, onRetry }) {
  if (loading) {
    return (
      <Card className={listClass}>
        <div role="status" aria-label="Loading jobs" className={listClass}>
          {Array.from({ length: 5 }, (_, index) => (
            <JobSkeleton key={index} /> // placeholders never reorder, so index is fine
          ))}
        </div>
      </Card>
    )
  }

  return (
    <>
      {error && (
        <div
          role="alert"
          className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          <span>{error}</span>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}

      {jobs.length > 0 ? (
        <Card className={listClass}>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} action={<SaveJobButton job={job} />} />
          ))}
        </Card>
      ) : (
        !error && <EmptyState title="No jobs match" message="Try fewer or different words." />
      )}
    </>
  )
}
