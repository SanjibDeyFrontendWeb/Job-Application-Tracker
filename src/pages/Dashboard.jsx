import { useMemo } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatBox from '../components/StatBox.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { useAuth } from '../hooks/useAuth.js'
import { formatDate, STATUSES, today } from '../utils/applications.js'
import { getStats } from '../utils/stats.js'

const accents = {
  Saved: 'bg-slate-400',
  Applied: 'bg-blue-500',
  Interview: 'bg-amber-500',
  Offer: 'bg-emerald-500',
  Rejected: 'bg-red-500',
}

export default function Dashboard() {
  const { user } = useAuth()
  const { applications } = useApplications()
  const todayDate = today()

  // Walks the whole list several times, so redo it only when the data changes
  const { counts, submitted, responded, responseRate, upcoming } = useMemo(
    () => getStats(applications, todayDate),
    [applications, todayDate],
  )

  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Welcome back, ${user}.`}>
        <Button to="/applications/new">+ Add application</Button>
      </PageHeader>

      {applications.length === 0 ? (
        <EmptyState
          icon="🚀"
          title="Your job hunt starts here"
          message="Add an application, or save a live listing from Explore Jobs."
        >
          <Button to="/applications/new">Add your first application</Button>
          <Button to="/explore" variant="secondary">
            Explore jobs
          </Button>
        </EmptyState>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {STATUSES.map((status) => (
              <StatBox key={status} label={status} value={counts[status]} accent={accents[status]} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <h2 className="text-lg font-bold">Response rate</h2>
              <p className="mt-3 text-5xl font-extrabold">{responseRate}%</p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full rounded-full bg-indigo-600" style={{ width: `${responseRate}%` }} />
              </div>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                {responded} of {submitted} submitted applications got a reply (interview, offer or
                rejection).
              </p>
            </Card>

            <Card>
              <h2 className="text-lg font-bold">Upcoming interviews</h2>
              {upcoming.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  Nothing scheduled. Set the status to Interview and add an interview date.
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-slate-200 dark:divide-slate-800">
                  {upcoming.map((item) => (
                    <li key={item.id}>
                      <Link to={`/applications/${item.id}`} className="flex justify-between gap-3 py-3 hover:underline">
                        <span className="min-w-0 truncate">
                          <strong>{item.company}</strong> · {item.role}
                        </span>
                        <span className="shrink-0 text-sm">{formatDate(item.interviewDate)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </div>
      )}
    </>
  )
}
