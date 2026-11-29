import { useApplications } from '../hooks/useApplications.js'
import { useAuth } from '../hooks/useAuth.js'
import { emptyApplication } from '../utils/applications.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

// Reads only from Context: login state and the saved applications
export default function SaveJobButton({ job }) {
  const { user } = useAuth()
  const { applications, addApplication } = useApplications()
  // The link also matches jobs saved before the app had several sources
  const saved = applications.find((item) => item.sourceId === job.id || item.jobUrl === job.url)

  if (!user) {
    return (
      <Button to="/login" variant="secondary" size="sm">
        <Icon name="bookmark" /> Log in to save
      </Button>
    )
  }

  if (saved) {
    return (
      <Button to={`/applications/${saved.id}`} variant="ghost" size="sm">
        <Icon name="check" /> Saved
      </Button>
    )
  }

  function save() {
    addApplication({
      ...emptyApplication,
      status: 'Saved',
      company: job.company,
      role: job.title,
      jobUrl: job.url,
      notes: [`Location: ${job.location}`, job.salary && `Listed salary: ${job.salary}`, `Source: ${job.source}`]
        .filter(Boolean)
        .join('\n'),
      sourceId: job.id, // stops the same listing being saved twice
    })
  }

  return (
    <Button size="sm" onClick={save}>
      <Icon name="bookmark" /> Save
    </Button>
  )
}
