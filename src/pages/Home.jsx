import Button from '../components/Button.jsx'
import CallToAction from '../components/home/CallToAction.jsx'
import Categories from '../components/home/Categories.jsx'
import Faq from '../components/home/Faq.jsx'
import Features from '../components/home/Features.jsx'
import HeroSlider from '../components/home/HeroSlider.jsx'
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
      <HeroSlider jobs={jobs} signedIn={signedIn} />
      <Categories jobs={jobs} />

      <section className="relative overflow-hidden bg-ink py-20">
        {/* Soft glows and a dot pattern behind the cards */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] bg-size-[22px_22px]" />
        <div aria-hidden="true" className="absolute -top-32 -left-24 size-112 rounded-full bg-brand-500/40 blur-3xl" />
        <div aria-hidden="true" className="absolute top-1/3 -right-32 size-104 rounded-full bg-accent-500/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 left-1/3 size-96 rounded-full bg-lime-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4">
          <SectionTitle onDark eyebrow="Fresh openings" title="Latest remote jobs" />
          <JobList jobs={jobs.slice(0, 6)} loading={loading} error={error} onRetry={retry} />
          <div className="mt-10 text-center">
            <Button to="/explore" variant="lime" size="lg">
              {signedIn ? 'See every job' : 'Log in to see every job'}
              <Icon name="arrow" />
            </Button>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Features />
      <Faq />
      <CallToAction signedIn={signedIn} />
    </>
  )
}
