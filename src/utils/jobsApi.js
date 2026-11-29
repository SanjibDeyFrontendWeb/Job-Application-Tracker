import { sources } from './jobSources.js'

const CACHE_KEY = 'job-tracker:jobs-v3'
const FRESH_FOR = 6 * 60 * 60 * 1000 // 6 hours
const RETRY_AFTER = 30 * 60 * 1000 // when a source failed, try again sooner

export function readJobCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (!Array.isArray(cache?.jobs)) return null
    return { jobs: cache.jobs, isFresh: Date.now() < cache.expiresAt }
  } catch {
    return null
  }
}

// Asks every source at once. One failing source does not hide the others.
export async function fetchJobs(signal) {
  const results = await Promise.allSettled(sources.map((source) => source.load(signal)))
  if (signal.aborted) throw new DOMException('Aborted', 'AbortError')

  const jobs = results
    .flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
    .sort((a, b) => b.postedAt - a.postedAt)
  const failed = sources.filter((_, i) => results[i].status === 'rejected').map((s) => s.name)
  if (jobs.length === 0) throw new Error('No job source answered')

  try {
    const expiresAt = Date.now() + (failed.length ? RETRY_AFTER : FRESH_FOR)
    localStorage.setItem(CACHE_KEY, JSON.stringify({ expiresAt, jobs }))
    // Caches from older versions
    localStorage.removeItem('job-tracker:jobs')
    localStorage.removeItem('job-tracker:jobs-v2')
  } catch {
    // No room to cache: still return the jobs
  }
  return { jobs, failed }
}
