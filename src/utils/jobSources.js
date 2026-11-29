// Three free, keyless remote-job feeds. Each one is converted to the same shape.
import { categorize, getLevel, getRegions, getRole, getType } from './classifyJob.js'

// Feeds send text like "R&amp;D". DOMParser decodes it without running anything.
const decode = (text) =>
  new DOMParser().parseFromString(text || '', 'text/html').documentElement.textContent.trim()

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
  return response.json()
}

function formatPay(min, max, currency = 'USD', period = 'year') {
  const short = (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n))
  const range = [min, max].filter(Boolean).map(short).join(' – ')
  return range ? `${currency} ${range} / ${period.replace(/ly$/, '')}` : ''
}

// One function builds every job, so all sources end up identical in shape
function makeJob({ source, id, title, company, logo, category, type, level, location, salary, salaryUsd, url, date }) {
  const cleanTitle = decode(title)
  const place = decode(location).replace(/\s+/g, ' ')
  return {
    id: `${source}-${id}`,
    source,
    title: cleanTitle,
    company: decode(company) || 'Unknown company',
    logo: logo || '',
    category: categorize(decode(category), cleanTitle),
    role: getRole(cleanTitle),
    type: getType(type),
    level: getLevel(level, cleanTitle),
    location: place || 'Remote',
    regions: getRegions(place),
    salary: salary || '',
    // Yearly US dollars, used only for sorting. Over a million is a typo in the feed.
    salaryUsd: salaryUsd <= 1_000_000 ? salaryUsd || 0 : 0,
    url,
    postedAt: Date.parse(date) || 0,
  }
}

const isYearlyUsd = (currency, period) => currency === 'USD' && /year|annual/i.test(period || '')

function fromJobicy(job) {
  const top = job.salaryMax || job.salaryMin
  return makeJob({
    source: 'Jobicy',
    id: job.id,
    title: job.jobTitle,
    company: job.companyName,
    logo: job.companyLogo,
    category: [job.jobIndustry].flat().join(' '),
    type: [job.jobType].flat().join(' '),
    level: job.jobLevel,
    location: job.jobGeo,
    salary: formatPay(job.salaryMin, job.salaryMax, job.salaryCurrency, job.salaryPeriod),
    salaryUsd: isYearlyUsd(job.salaryCurrency, job.salaryPeriod) ? top : 0,
    url: job.url,
    date: job.pubDate,
  })
}

// Jobicy sends 100 jobs at a time; `nextCursor` asks for the following 100
async function loadJobicy(signal) {
  const url = 'https://jobicy.com/api/v2/remote-jobs?count=100'
  const first = await getJson(url, signal)
  let jobs = first.jobs
  if (first.nextCursor) {
    // A failed second page should not throw away the first one
    const second = await getJson(`${url}&cursor=${encodeURIComponent(first.nextCursor)}`, signal).catch(
      () => ({ jobs: [] }),
    )
    jobs = [...jobs, ...second.jobs]
  }
  return jobs.map(fromJobicy)
}

async function loadRemoteOk(signal) {
  const data = await getJson('https://remoteok.com/api', signal)
  return data
    .filter((job) => job.position) // the first entry is their legal notice
    .map((job) =>
      makeJob({
        source: 'Remote OK',
        id: job.id,
        title: job.position,
        company: job.company,
        logo: job.company_logo || job.logo,
        category: '',
        type: (job.tags || []).join(' '),
        level: '',
        location: job.location,
        salary: formatPay(job.salary_min, job.salary_max),
        salaryUsd: job.salary_max || job.salary_min,
        url: job.url,
        date: job.date,
      }),
    )
}

async function loadRemotive(signal) {
  const data = await getJson('https://remotive.com/api/remote-jobs', signal)
  return data.jobs.map((job) =>
    makeJob({
      source: 'Remotive',
      id: job.id,
      title: job.title,
      company: job.company_name,
      logo: job.company_logo,
      category: job.category,
      type: job.job_type,
      level: '',
      location: job.candidate_required_location,
      salary: job.salary,
      url: job.url,
      date: job.publication_date,
    }),
  )
}

export const sources = [
  { name: 'Jobicy', site: 'https://jobicy.com', load: loadJobicy },
  { name: 'Remote OK', site: 'https://remoteok.com', load: loadRemoteOk },
  { name: 'Remotive', site: 'https://remotive.com', load: loadRemotive },
]
