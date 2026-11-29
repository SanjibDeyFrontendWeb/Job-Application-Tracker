import { useMemo, useState } from 'react'
import ApplicationCard from '../components/ApplicationCard.jsx'
import Button from '../components/Button.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FilterBar from '../components/FilterBar.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useApplications } from '../hooks/useApplications.js'

const noFilters = { search: '', status: 'All', sort: 'newest' }

export default function Applications() {
  const { applications, changeStatus, deleteApplication } = useApplications()
  const [toDelete, setToDelete] = useState(null)
  // Lifted up: FilterBar changes these, the list below reads them
  const [filters, setFilters] = useState(noFilters)

  // Recalculated only when the data or a filter changes, not when the modal opens
  const visible = useMemo(() => {
    const search = filters.search.trim().toLowerCase()
    const direction = filters.sort === 'newest' ? -1 : 1

    return applications
      .filter((item) => filters.status === 'All' || item.status === filters.status)
      .filter((item) => item.company.toLowerCase().includes(search))
      .sort((a, b) => direction * a.appliedDate.localeCompare(b.appliedDate))
  }, [applications, filters])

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
        <>
          <FilterBar filters={filters} onChange={setFilters} />

          {visible.length === 0 ? (
            <EmptyState icon="🔍" title="No matches" message="No application fits these filters.">
              <Button variant="secondary" onClick={() => setFilters(noFilters)}>
                Clear filters
              </Button>
            </EmptyState>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onStatusChange={changeStatus}
                  onDelete={setToDelete}
                />
              ))}
            </div>
          )}
        </>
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
