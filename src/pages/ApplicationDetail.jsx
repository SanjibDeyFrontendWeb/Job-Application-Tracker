import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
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
      <EmptyState title="Application not found" message="It may have been deleted.">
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
    <>
      <Link
        to="/applications"
        className="mb-3 inline-block text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
      >
        ← All applications
      </Link>

      <PageHeader title={application.role} subtitle={application.company}>
        <Button to={`/applications/${id}/edit`} variant="secondary">
          <Icon name="pencil" /> Edit
        </Button>
        <Button variant="ghost" onClick={() => setConfirming(true)}>
          <Icon name="trash" /> Delete
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_18rem]">
        <section aria-labelledby="timeline" className="order-last lg:order-none">
          <h2 id="timeline" className="mb-2 font-semibold">
            Timeline
          </h2>
          <Card className="p-5">
            <NotesTimeline
              key={id}
              notes={application.timeline}
              onAdd={(note) => addNote(id, note)}
              onDelete={(noteId) => deleteNote(id, noteId)}
            />
          </Card>
        </section>

        <section aria-labelledby="details">
          <h2 id="details" className="mb-2 font-semibold">
            Details
          </h2>
          <Card className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-3">
              <Badge status={application.status} />
              <StatusSelect
                label="Change status"
                value={application.status}
                onChange={(status) => changeStatus(id, status)}
              />
            </div>

            <dl className="space-y-3 border-t border-stone-200 pt-4 dark:border-stone-800">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-stone-500 dark:text-stone-400">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {application.jobUrl && (
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline dark:text-brand-300"
              >
                Open job posting <Icon name="external" />
              </a>
            )}

            {application.notes && (
              <div className="border-t border-stone-200 pt-4 dark:border-stone-800">
                <h3 className="text-sm text-stone-500 dark:text-stone-400">Notes</h3>
                <p className="mt-1 text-sm break-words whitespace-pre-wrap">{application.notes}</p>
              </div>
            )}
          </Card>
        </section>
      </div>

      <ConfirmDialog
        open={confirming}
        title="Delete application?"
        message={`${application.role} at ${application.company} will be removed for good.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirming(false)}
      />
    </>
  )
}
