import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import NotesTimeline from '../components/NotesTimeline.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusSelect from '../components/StatusSelect.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { formatDate, formatSalary } from '../utils/applications.js'

export default function ApplicationDetail() {
  const { id } = useParams() // from the dynamic route /applications/:id
  const navigate = useNavigate()
  const { applications, changeStatus, deleteApplication, addNote, deleteNote } = useApplications()
  const [confirming, setConfirming] = useState(false)
  const application = applications.find((item) => item.id === id)

  if (!application) {
    return (
      <EmptyState icon="🤷" title="Application not found" message="It may have been deleted.">
        <Button to="/applications">Back to applications</Button>
      </EmptyState>
    )
  }

  function handleDelete() {
    deleteApplication(id)
    navigate('/applications')
  }

  const facts = [
    { label: 'Applied on', value: formatDate(application.appliedDate) },
    { label: 'Interview on', value: formatDate(application.interviewDate) },
    { label: 'Salary range', value: formatSalary(application) },
  ]

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link to="/applications" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">
        ← All applications
      </Link>

      <PageHeader title={application.role} subtitle={application.company}>
        <Button to={`/applications/${id}/edit`} variant="secondary">
          Edit
        </Button>
        <Button variant="danger" onClick={() => setConfirming(true)}>
          Delete
        </Button>
      </PageHeader>

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <Badge status={application.status} />
          <StatusSelect
            label="Change status"
            value={application.status}
            onChange={(status) => changeStatus(id, status)}
          />
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-slate-500 dark:text-slate-400">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {application.jobUrl && (
          <a
            href={application.jobUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Open job posting ↗
          </a>
        )}

        {application.notes && (
          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <h2 className="text-sm text-slate-500 dark:text-slate-400">Notes</h2>
            <p className="mt-1 break-words whitespace-pre-wrap">{application.notes}</p>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-bold">Timeline</h2>
        <NotesTimeline
          key={id}
          notes={application.timeline}
          onAdd={(note) => addNote(id, note)}
          onDelete={(noteId) => deleteNote(id, noteId)}
        />
      </Card>

      <ConfirmDialog
        open={confirming}
        title="Delete application?"
        message={`${application.role} at ${application.company} will be removed for good.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirming(false)}
      />
    </div>
  )
}
