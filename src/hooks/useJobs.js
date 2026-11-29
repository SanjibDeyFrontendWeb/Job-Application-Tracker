import { useEffect, useState } from 'react'
import { fetchJobs, readJobCache } from '../utils/jobsApi.js'

// Loading, error and data for the job listings. Used by Home and Explore Jobs.
export function useJobs() {
  const [state, setState] = useState(() => {
    const cache = readJobCache()
    return cache?.isFresh
      ? { jobs: cache.jobs, loading: false, error: '' }
      : { jobs: [], loading: true, error: '' }
  })
  // Changing this number runs the effect again (the "Try again" button)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // These free APIs ask for few requests, so use the cache if we can
    if (attempt === 0 && readJobCache()?.isFresh) return // "Try again" always fetches

    const controller = new AbortController()

    fetchJobs(controller.signal)
      .then(({ jobs, failed }) => {
        const error = failed.length ? `Could not reach ${failed.join(' and ')}. Showing the rest.` : ''
        setState({ jobs, loading: false, error })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return // the page was closed
        setState({
          jobs: readJobCache()?.jobs ?? [], // older listings beat none
          loading: false,
          error: 'Could not load live jobs. Check your connection and try again.',
        })
      })

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState({ jobs: [], loading: true, error: '' })
    setAttempt((count) => count + 1)
  }

  return { ...state, retry }
}
