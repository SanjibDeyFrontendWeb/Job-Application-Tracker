import { useMemo } from 'react'
import { Link } from 'react-router'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatBox from '../components/StatBox.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { useAuth } from '../hooks/useAuth.js'
import { formatDate, STATUSES, today } from '../utils/applications.js'
import { getStats } from '../utils/stats.js'

const linkClass = 'text-sm font-medium text-brand-700 hover:underline dark:text-brand-300'

export default function Dashboard() {
  const { user } = useAuth()
  const { applications } = useApplications()
  const todayDate = today()

  // Walks the whole list several times, so redo it only when the data changes
  const { counts, submitted, responded, responseRate, upcoming } = useMemo(
    () => getStats(applications, todayDate),
    [applications, todayDate],
  )

  const recent = applications.slice(0, 5) // new ones are added at the front
  const needsDate = applications.filter((item) => item.status === 'Interview' && !item.interviewDate)

  return (
    <>
      <PageHeader title={`Hello, ${user}`} subtitle="Here is where your job hunt stands.">
        <Button to="/applications/new">
          <Icon name="plus" /> Add application
        </Button>
      </PageHeader>

      {applications.length === 0 ? (
        <EmptyState
          title="Nothing tracked yet"
          message="Add a job you found anywhere, or save a live opening from Explore."
        >
          <Button to="/applications/new">Add your first application</Button>
          <Button to="/explore" variant="secondary">
            Explore jobs
          </Button>
        </EmptyState>
      ) : (
        <div className="space-y-6">
          <section aria-labelledby="pipeline">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <h2 id="pipeline" className="font-semibold">
                Pipeline
              </h2>
              <Link to="/applications" className={linkClass}>
                All applications ({applications.length})
              </Link>
            </div>
            {/* The 1px gap over a grey background draws the dividers */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-5 dark:border-stone-800 dark:bg-stone-800">
              {STATUSES.map((status) => (
                <StatBox key={status} status={status} value={counts[status]} />
              ))}
              {/* Fills the empty sixth cell on the two-column layout */}
              <div className="bg-white sm:hidden dark:bg-stone-900" />
            </div>
          </section>

          {/* Phones show these in this order; large screens place them in two columns */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:grid-rows-[auto_1fr]">
            <section aria-labelledby="rate" className="lg:col-start-2 lg:row-start-2">
              <h2 id="rate" className="mb-2 font-semibold">
                Response rate
              </h2>
              <Card className="p-4">
                <p className="text-3xl font-semibold tabular-nums">{responseRate}%</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                  <div
                    className="h-full rounded-full bg-brand-600 dark:bg-brand-300"
                    style={{ width: `${responseRate}%` }}
                  />
                </div>
                <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
                  {responded} of {submitted} submitted applications got a reply. Saved jobs are not
                  counted.
                </p>
              </Card>
            </section>

            <section aria-labelledby="recent" className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <h2 id="recent" className="mb-2 font-semibold">
                Recently added
              </h2>
              <Card className="divide-y divide-stone-200 dark:divide-stone-800">
                {recent.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 p-4">
                    <Link to={`/applications/${item.id}`} className="min-w-0 hover:underline">
                      <span className="block truncate font-medium">{item.role}</span>
                      <span className="block truncate text-sm text-stone-500 dark:text-stone-400">
                        {item.company}
                      </span>
                    </Link>
                    <Badge status={item.status} />
                  </div>
                ))}
              </Card>
            </section>

            <section aria-labelledby="interviews" className="lg:col-start-2 lg:row-start-1">
              <h2 id="interviews" className="mb-2 font-semibold">
                Upcoming interviews
              </h2>
              <Card className="space-y-3 p-4">
                {upcoming.length === 0 ? (
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    None scheduled. Set an application to Interview and give it a date.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {upcoming.map((item) => (
                      <li key={item.id}>
                        <Link to={`/applications/${item.id}`} className="block hover:underline">
                          <span className="block font-medium">{formatDate(item.interviewDate)}</span>
                          <span className="block truncate text-sm text-stone-500 dark:text-stone-400">
                            {item.company} · {item.role}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {needsDate.map((item) => (
                  <Link
                    key={item.id}
                    to={`/applications/${item.id}/edit`}
                    className={`block ${linkClass}`}
                  >
                    Add an interview date for {item.company}
                  </Link>
                ))}
              </Card>
            </section>
          </div>
        </div>
      )}
    </>
  )
}
