const API_URL = 'https://remotive.com/api/remote-jobs'
const CACHE_KEY = 'job-tracker:jobs'
const CACHE_HOURS = 6

export function readJobCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (!Array.isArray(cache?.jobs)) return null
    const isFresh = Date.now() - cache.savedAt < CACHE_HOURS * 60 * 60 * 1000
    return { jobs: cache.jobs, isFresh }
  } catch {
    return null
  }
}

// Keep only the fields the app shows. The HTML description is left out on purpose.
function toJob(raw) {
  return {
    id: raw.id,
    title: raw.title.trim(),
    company: raw.company_name.trim(),
    logo: raw.company_logo,
    category: raw.category,
    type: (raw.job_type || '').replaceAll('_', ' '),
    location: raw.candidate_required_location || 'Remote',
    salary: raw.salary || '',
    url: raw.url,
  }
}

export async function fetchJobs(signal) {
  const response = await fetch(API_URL, { signal })
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

  const data = await response.json()
  const jobs = data.jobs.map(toJob)

  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), jobs }))
  } catch {
    // No room to cache: still return the jobs
  }
  return jobs
}
