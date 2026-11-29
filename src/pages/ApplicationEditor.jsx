import { useNavigate, useParams } from 'react-router'
import ApplicationForm from '../components/ApplicationForm.jsx'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useApplications } from '../hooks/useApplications.js'
import { emptyApplication, today } from '../utils/applications.js'

// One page for both "add" and "edit": an id in the URL means edit
export default function ApplicationEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applications, addApplication, updateApplication } = useApplications()
  const existing = applications.find((item) => item.id === id)

  if (id && !existing) {
    return (
      <EmptyState icon="🤷" title="Application not found" message="It may have been deleted.">
        <Button to="/applications">Back to applications</Button>
      </EmptyState>
    )
  }

  function handleSubmit(values) {
    if (existing) {
      updateApplication(id, values)
      navigate(`/applications/${id}`)
    } else {
      const newId = addApplication(values)
      navigate(`/applications/${newId}`)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={existing ? 'Edit application' : 'Add application'} />
      <ApplicationForm
        key={id ?? 'new'} // a different application gets a fresh form
        initialValues={existing ?? { ...emptyApplication, appliedDate: today() }}
        submitLabel={existing ? 'Save changes' : 'Add application'}
        onSubmit={handleSubmit}
        onCancel={() => navigate(existing ? `/applications/${id}` : '/applications')}
      />
    </div>
  )
}
