import { STATUSES } from './applications.js'

const RESPONDED = ['Interview', 'Offer', 'Rejected']

export function getStats(applications, todayDate) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]))
  for (const item of applications) counts[item.status] += 1

  // "Saved" jobs were never sent, so they do not count against the response rate
  const submitted = applications.length - counts.Saved
  const responded = RESPONDED.reduce((total, status) => total + counts[status], 0)
  const responseRate = submitted === 0 ? 0 : Math.round((responded / submitted) * 100)

  // YYYY-MM-DD strings compare correctly as text
  const upcoming = applications
    .filter((item) => item.status === 'Interview' && item.interviewDate >= todayDate)
    .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate))

  return { counts, submitted, responded, responseRate, upcoming }
}
