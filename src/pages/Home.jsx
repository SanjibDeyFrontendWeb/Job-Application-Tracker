import Button from '../components/Button.jsx'
import CallToAction from '../components/home/CallToAction.jsx'
import Categories from '../components/home/Categories.jsx'
import Faq from '../components/home/Faq.jsx'
import Features from '../components/home/Features.jsx'
import Hero from '../components/home/Hero.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import SectionTitle from '../components/home/SectionTitle.jsx'
import Icon from '../components/Icon.jsx'
import JobList from '../components/JobList.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useJobs } from '../hooks/useJobs.js'

export default function Home() {
  const { user } = useAuth()
  const { jobs, loading, error, retry } = useJobs()
  const signedIn = Boolean(user)

  return (
    <>
      <Hero jobCount={jobs.length} signedIn={signedIn} />
      <Categories jobs={jobs} />

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <SectionTitle eyebrow="Fresh openings" title="Latest remote jobs" />
        <JobList jobs={jobs.slice(0, 6)} loading={loading} error={error} onRetry={retry} />
        <div className="mt-8 text-center">
          <Button to="/explore" variant="secondary" size="lg">
            {signedIn ? 'See every job' : 'Log in to see every job'}
            <Icon name="arrow" />
          </Button>
        </div>
      </section>

      <HowItWorks />
      <Features />
      <Faq />
      <CallToAction signedIn={signedIn} />
    </>
  )
}
