import { useMemo, useState } from 'react'
import Button from '../components/Button.jsx'
import FormInput from '../components/FormInput.jsx'
import JobGrid from '../components/JobGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { useJobs } from '../hooks/useJobs.js'
import { emptyApplication } from '../utils/applications.js'

export default function ExploreJobs() {
  const { jobs, loading, error, retry } = useJobs()
  const { applications, addApplication } = useApplications()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => [...new Set(jobs.map((job) => job.category))].sort(), [jobs])

  const query = search.trim().toLowerCase()
  const visible = jobs.filter(
    (job) =>
      (category === 'All' || job.category === category) &&
      `${job.title} ${job.company}`.toLowerCase().includes(query),
  )

  const savedIds = new Set(applications.map((item) => item.sourceId))

  function saveJob(job) {
    addApplication({
      ...emptyApplication,
      status: 'Saved',
      company: job.company,
      role: job.title,
      jobUrl: job.url,
      notes: [`Location: ${job.location}`, job.salary && `Listed salary: ${job.salary}`, 'Source: Remotive']
        .filter(Boolean)
        .join('\n'),
      sourceId: job.id, // stops the same listing being saved twice
    })
  }

  return (
    <>
      <PageHeader title="Explore jobs" subtitle="Live remote listings from Remotive." />

      <div className="mb-6 grid gap-3 sm:grid-cols-[2fr_1fr]">
        <FormInput
          label="Search title or company"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <FormInput
          label="Category"
          as="select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </FormInput>
      </div>

      <JobGrid
        jobs={visible}
        loading={loading}
        error={error}
        onRetry={retry}
        renderAction={(job) =>
          savedIds.has(job.id) ? (
            <Button size="sm" variant="secondary" disabled>
              Saved ✓
            </Button>
          ) : (
            <Button size="sm" onClick={() => saveJob(job)}>
              Save to tracker
            </Button>
          )
        }
      />
    </>
  )
}
