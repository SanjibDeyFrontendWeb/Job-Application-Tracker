import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import ApplicationCard from '../components/ApplicationCard.jsx'
import Button from '../components/Button.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FilterBar from '../components/FilterBar.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { STATUSES } from '../utils/applications.js'

export default function Applications() {
  const { applications, changeStatus, deleteApplication } = useApplications()
  const [toDelete, setToDelete] = useState(null)

  // The status filter lives in the URL (?status=Offer), so other pages can link to it
  const [params, setParams] = useSearchParams()
  const status = STATUSES.includes(params.get('status')) ? params.get('status') : 'All'
  // Lifted up: FilterBar changes these, the list below reads them
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')

  const counts = useMemo(() => {
    const result = { All: applications.length }
    for (const name of STATUSES) {
      result[name] = applications.filter((item) => item.status === name).length
    }
    return result
  }, [applications])

  // Recalculated only when the data or a filter changes, not when the dialog opens
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    const direction = sort === 'newest' ? -1 : 1

    return applications
      .filter((item) => status === 'All' || item.status === status)
      .filter((item) => item.company.toLowerCase().includes(query))
      .sort((a, b) => direction * a.appliedDate.localeCompare(b.appliedDate))
  }, [applications, status, search, sort])

  function selectStatus(next) {
    setParams(next === 'All' ? {} : { status: next }, { replace: true })
  }

  function clearFilters() {
    setSearch('')
    selectStatus('All')
  }

  function confirmDelete() {
    deleteApplication(toDelete.id)
    setToDelete(null)
  }

  return (
    <>
      <PageHeader title="Applications" subtitle="Every job you are tracking.">
        <Button to="/applications/new">
          <Icon name="plus" /> Add application
        </Button>
      </PageHeader>

      {applications.length === 0 ? (
        <EmptyState title="No applications yet" message="Add your first one to start tracking.">
          <Button to="/applications/new">Add application</Button>
          <Button to="/explore" variant="secondary">
            Explore jobs
          </Button>
        </EmptyState>
      ) : (
        <>
          <FilterBar
            status={status}
            counts={counts}
            search={search}
            sort={sort}
            onStatusChange={selectStatus}
            onSearchChange={setSearch}
            onSortChange={setSort}
          />

          {visible.length === 0 ? (
            <EmptyState title="No matches" message="No application fits these filters.">
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            </EmptyState>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
