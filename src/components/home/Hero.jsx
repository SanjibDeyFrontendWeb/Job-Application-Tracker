import { useState } from 'react'
import { useNavigate } from 'react-router'
import { photos } from '../../utils/photos.js'
import Button from '../Button.jsx'
import Icon from '../Icon.jsx'

export default function Hero({ jobCount, signedIn }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    // Explore is protected: visitors log in first, then arrive with this search
    navigate(`/explore?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent-100 px-3 py-1 text-sm font-semibold text-accent-700 dark:bg-accent-700/25 dark:text-accent-300">
            <Icon name="bolt" />
            {jobCount ? `${jobCount} remote jobs right now` : 'Live remote jobs'}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-bold sm:text-6xl">
            Your job hunt, <span className="text-brand-600 dark:text-brand-300">organised</span> from
            first click to offer.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-stone-600 dark:text-stone-300">
            Find remote openings, save the good ones and follow every application without a single
            spreadsheet.
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="mt-8 flex max-w-lg gap-2 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg shadow-brand-900/5 dark:border-stone-800 dark:bg-stone-900"
          >
            <input
              type="search"
              aria-label="Search remote jobs"
              placeholder="Try “react developer”"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent px-3 text-base"
            />
            <Button type="submit" variant="accent">
              <Icon name="search" /> Search
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button to={signedIn ? '/dashboard' : '/login'} size="lg">
              {signedIn ? 'Open my dashboard' : 'Start tracking free'}
              <Icon name="arrow" />
            </Button>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -top-6 -right-6 size-48 rounded-full bg-accent-300/50 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-8 -left-8 size-56 rounded-full bg-brand-300/40 blur-2xl" />
          <img
            src={photos.hero}
            alt="A person working on a laptop at a bright desk"
            className="relative aspect-[4/3] w-full rounded-3xl bg-stone-200 object-cover shadow-xl dark:bg-stone-800"
          />
          {/* An example of what a tracked application looks like */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-8 dark:bg-stone-900"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <Icon name="bell" className="size-5" />
            </span>
            <div className="text-sm">
              <p className="font-semibold">Interview on Friday</p>
              <p className="text-stone-500 dark:text-stone-400">Example reminder on your dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
