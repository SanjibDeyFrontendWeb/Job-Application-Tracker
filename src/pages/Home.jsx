import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Icon from '../components/Icon.jsx'
import JobList from '../components/JobList.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useJobs } from '../hooks/useJobs.js'
import { STATUSES } from '../utils/applications.js'
import { filterJobs } from '../utils/filterJobs.js'
import { statusDot } from '../utils/statusStyles.js'

const PREVIEW = 6

const steps = [
  { title: 'Find or add a job', text: 'Save a listing from this page, or add one you found elsewhere.' },
  { title: 'Move it along', text: 'Change the status as you apply, interview and hear back.' },
  { title: 'Keep notes', text: 'Date every call and email, so you walk into interviews prepared.' },
]

export default function Home() {
  const { user } = useAuth()
  const { jobs, loading, error, retry } = useJobs()
  const [query, setQuery] = useState('')
  const matches = filterJobs(jobs, query)

  return (
    <div className="space-y-14">
      <section className="grid gap-10 pt-4 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <h1 className="max-w-xl text-4xl font-semibold sm:text-5xl">
            Know where every application stands.
          </h1>
          <p className="mt-4 max-w-lg text-lg text-stone-600 dark:text-stone-300">
            A private notebook for your job hunt. Save openings, follow each one to an answer and
            never wonder who you still need to chase.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to={user ? '/applications/new' : '/login'} size="lg">
              {user ? 'Add an application' : 'Start tracking'}
              <Icon name="arrow" />
            </Button>
            {user && (
              <Button to="/dashboard" variant="secondary" size="lg">
                Open dashboard
              </Button>
            )}
          </div>
          <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
            No password. Your data never leaves this browser.
          </p>
        </div>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-stone-500 dark:text-stone-400">How it works</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-900 dark:bg-brand-900 dark:text-brand-100">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-stone-200 pt-4 text-xs dark:border-stone-800">
            {STATUSES.map((status) => (
              <li key={status} className="flex items-center gap-1.5">
                <span className={`size-2 rounded-full ${statusDot[status]}`} />
                {status}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="latest-jobs">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="latest-jobs" className="text-2xl font-semibold">
              Remote openings
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Supplied by{' '}
              <a href="https://remotive.com" target="_blank" rel="noreferrer" className="underline">
                Remotive
              </a>
              , refreshed every few hours.
            </p>
          </div>
          <SearchInput
            label="Search jobs"
            placeholder="Search title, company or place"
            value={query}
            onChange={setQuery}
            className="w-full sm:w-80"
          />
        </div>

        <JobList jobs={matches.slice(0, PREVIEW)} loading={loading} error={error} onRetry={retry} />

        {matches.length > PREVIEW && (
          <p className="mt-4 text-center text-sm">
            <Link
              to={user ? '/explore' : '/login'}
              className="font-medium text-brand-700 hover:underline dark:text-brand-300"
            >
              {user ? `See all ${matches.length} openings` : `Log in to see all ${matches.length} openings`}
            </Link>
          </p>
        )}
      </section>
    </div>
  )
}
