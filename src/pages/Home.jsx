import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import JobGrid from '../components/JobGrid.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useJobs } from '../hooks/useJobs.js'

const features = [
  { icon: '🗂️', title: 'Track every application', text: 'Company, role, salary, status and notes in one place.' },
  { icon: '📈', title: 'See your progress', text: 'Counts per status, upcoming interviews and response rate.' },
  { icon: '🔒', title: 'Private by design', text: 'Everything you enter stays in your own browser.' },
]

export default function Home() {
  const { user } = useAuth()
  const { jobs, loading, error, retry } = useJobs()

  return (
    <div className="space-y-12">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-14 text-center text-white sm:py-20">
        <h1 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">
          Organise your job hunt, one application at a time
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-indigo-100">
          Browse remote openings, save the ones you like and follow each one from applied to offer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to={user ? '/dashboard' : '/login'} variant="secondary" size="lg" className="text-slate-900 dark:text-white">
            {user ? 'Open my dashboard' : 'Start tracking'}
          </Button>
          <a href="#latest-jobs" className="rounded-lg px-5 py-3 font-medium underline-offset-4 hover:underline">
            See latest jobs ↓
          </a>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title}>
            <div className="text-2xl" aria-hidden="true">{feature.icon}</div>
            <h2 className="mt-2 font-semibold">{feature.title}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{feature.text}</p>
          </Card>
        ))}
      </section>

      <section id="latest-jobs" className="scroll-mt-32">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Latest remote jobs</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Listings provided by Remotive.</p>
          </div>
          <Button to={user ? '/explore' : '/login'} variant="secondary" size="sm">
            {user ? 'Explore all jobs' : 'Log in to save jobs'}
          </Button>
        </div>
        <JobGrid jobs={jobs.slice(0, 6)} loading={loading} error={error} onRetry={retry} />
      </section>
    </div>
  )
}
