// Search runs in the browser: every word typed must appear somewhere in the job
export function filterJobs(jobs, query, category = 'All') {
  const words = query.trim().toLowerCase().split(/\s+/)

  return jobs.filter((job) => {
    const text = `${job.title} ${job.company} ${job.category} ${job.location}`.toLowerCase()
    return (
      (category === 'All' || job.category === category) && words.every((word) => text.includes(word))
    )
  })
}
