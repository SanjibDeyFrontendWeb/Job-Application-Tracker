import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { today } from '../utils/applications.js'
import { ApplicationsContext } from './ApplicationsContext.js'

// The single source of truth for applications, shared by every page
export default function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useLocalStorage('job-tracker:applications', [])

  // Replace one application, leaving the others untouched
  function patch(id, change) {
    setApplications((list) =>
      list.map((item) => (item.id === id ? { ...item, ...change(item) } : item)),
    )
  }

  function addApplication(values) {
    const id = crypto.randomUUID()
    setApplications((list) => [{ ...values, id, timeline: [] }, ...list])
    return id
  }

  const updateApplication = (id, values) => patch(id, () => values)

  const deleteApplication = (id) =>
    setApplications((list) => list.filter((item) => item.id !== id))

  const changeStatus = (id, status) =>
    patch(id, (item) => ({
      status,
      // Moving out of "Saved" means you have now applied
      appliedDate: status !== 'Saved' && !item.appliedDate ? today() : item.appliedDate,
    }))

  const addNote = (id, note) =>
    patch(id, (item) => ({
      timeline: [...item.timeline, { ...note, id: crypto.randomUUID() }],
    }))

  const deleteNote = (id, noteId) =>
    patch(id, (item) => ({ timeline: item.timeline.filter((note) => note.id !== noteId) }))

  const value = {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    changeStatus,
    addNote,
    deleteNote,
  }

  return <ApplicationsContext value={value}>{children}</ApplicationsContext>
}
