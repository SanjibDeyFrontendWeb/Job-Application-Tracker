import { useState } from 'react'
import ApplicationCard from '../components/ApplicationCard.jsx'
import Button from '../components/Button.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useApplications } from '../hooks/useApplications.js'

export default function Applications() {
  const { applications, changeStatus, deleteApplication } = useApplications()
  const [toDelete, setToDelete] = useState(null)

  function confirmDelete() {
    deleteApplication(toDelete.id)
    setToDelete(null)
  }

  return (
    <>
      <PageHeader title="Applications" subtitle="Everything you are tracking.">
        <Button to="/applications/new">+ Add application</Button>
      </PageHeader>

      {applications.length === 0 ? (
        <EmptyState title="No applications yet" message="Add your first one to start tracking.">
          <Button to="/applications/new">Add application</Button>
        </EmptyState>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onStatusChange={changeStatus}
              onDelete={setToDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete application?"
        message={toDelete && `${toDelete.role} at ${toDelete.company} will be removed for good.`}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}
