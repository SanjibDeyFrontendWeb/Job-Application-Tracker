import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function NotFound() {
  return (
    <EmptyState icon="🧭" title="Page not found" message="That address does not exist.">
      <Button to="/">Back to home</Button>
    </EmptyState>
  )
}
