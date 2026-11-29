import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { photos } from '../../utils/photos.js'
import Button from '../Button.jsx'
import Icon from '../Icon.jsx'
import HeroStats from './HeroStats.jsx'

const SECONDS = 6

const slides = [
  {
    image: photos.slideDesk,
    tag: 'Find remote work',
    title: 'Your next job is',
    highlight: 'one search away.',
    text: 'Browse live remote openings from three job boards and save the ones you like.',
  },
  {
    image: photos.slideInterview,
    tag: 'Stay prepared',
    title: 'Walk into every interview',
    highlight: 'ready.',
    text: 'Keep dates and dated notes for each company, so nothing slips your mind.',
  },
  {
    image: photos.slideTeam,
    tag: 'Track progress',
    title: 'From applied to offer,',
    highlight: 'all in view.',
    text: 'One clear pipeline shows where every application stands and who to chase.',
  },
]

const arrowClass =
  'grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-lime-400 hover:text-ink'

export default function HeroSlider({ jobs, signedIn }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const slide = slides[index]

  const goTo = (next) => setIndex((next + slides.length) % slides.length)

  // A timeout, not an interval: clicking a dot restarts the full countdown
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [index, paused])

  function handleSubmit(event) {
    event.preventDefault()
    // Explore is protected: visitors log in first, then arrive with this search
    navigate(`/explore?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative flex min-h-[calc(100svh-4.25rem)] flex-col overflow-hidden bg-ink text-white"
    >
      {/* All photos are stacked; only the current one is visible */}
      {slides.map((item, i) => (
        <img
          key={item.image}
          src={item.image}
          alt=""
          className={`absolute inset-0 size-full object-cover transition-[opacity,scale] ease-out [transition-duration:1200ms] motion-reduce:transition-none ${
            i === index ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
          }`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/70 to-brand-900/30" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10">
        {/* The key restarts the entrance animation for every slide */}
        <div key={index} className="max-w-2xl animate-rise motion-reduce:animate-none">
          <p className="inline-block rounded-full bg-lime-400 px-4 py-1 text-sm font-bold text-ink">
            {slide.tag}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            {slide.title} <span className="text-accent-500">{slide.highlight}</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-stone-200">{slide.text}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          role="search"
          className="mt-8 flex max-w-xl gap-2 rounded-2xl bg-white p-2 shadow-2xl"
        >
          <input
            type="search"
            aria-label="Search remote jobs"
            placeholder="Try “react developer”"
            value={query}
            onFocus={() => setPaused(true)}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent px-3 text-base text-ink"
          />
          <Button type="submit" variant="accent">
            <Icon name="search" /> Search
          </Button>
        </form>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button to={signedIn ? '/dashboard' : '/login'} variant="lime" size="lg">
            {signedIn ? 'Open my dashboard' : 'Start tracking free'}
            <Icon name="arrow" />
          </Button>
          <Button to="/explore" variant="glass" size="lg">
            Explore jobs
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="button" aria-label="Previous slide" onClick={() => goTo(index - 1)} className={arrowClass}>
            <Icon name="arrow" className="size-5 rotate-180" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => goTo(index + 1)} className={arrowClass}>
            <Icon name="arrow" className="size-5" />
          </button>
          <button
            type="button"
            aria-label={paused ? 'Play slides' : 'Pause slides'}
            onClick={() => setPaused((value) => !value)}
            className={arrowClass}
          >
            <Icon name={paused ? 'play' : 'pause'} className="size-5" />
          </button>
          <div className="ml-2 flex gap-2">
            {slides.map((item, i) => (
              <button
                key={item.tag}
                type="button"
                aria-label={`Show slide ${i + 1}: ${item.tag}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  i === index ? 'w-10 bg-lime-400' : 'w-2.5 bg-white/40 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <HeroStats jobs={jobs} />
    </section>
  )
}
