// All filtering runs in the browser, on the jobs already downloaded

export const noJobFilters = {
  q: '',
  category: '',
  role: '',
  type: '',
  level: '',
  region: '',
  posted: '', // number of days
  salary: '', // "1" means only jobs that list pay
  sort: 'newest',
}

const DAY = 24 * 60 * 60 * 1000

export function filterJobs(jobs, filters, now = Date.now()) {
  const { q, category, role, type, level, region, posted, salary, sort } = { ...noJobFilters, ...filters }
  const words = q.trim().toLowerCase().split(/\s+/)

  const result = jobs.filter((job) => {
    // Every word typed must appear somewhere in the job
    const text = `${job.title} ${job.company} ${job.category} ${job.role} ${job.location}`.toLowerCase()
    return (
      words.every((word) => text.includes(word)) &&
      (!category || job.category === category) &&
      (!role || job.role === role) &&
      (!type || job.type === type) &&
      (!level || job.level === level) &&
      // A "Worldwide" job can be done from any region
      (!region || job.regions.includes(region) || job.regions.includes('Worldwide')) &&
      (!posted || now - job.postedAt <= Number(posted) * DAY) &&
      (!salary || job.salary !== '')
    )
  })

  return result.sort((a, b) =>
    sort === 'salary' ? b.salaryUsd - a.salaryUsd : b.postedAt - a.postedAt,
  )
}

export function timeAgo(timestamp, now = Date.now()) {
  if (!timestamp) return ''
  const days = Math.floor((now - timestamp) / DAY)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return days < 30 ? `${days} days ago` : 'Over a month ago'
}
