import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link to="/" className="mt-2 inline-block text-indigo-600 underline">
        Back to Dashboard
      </Link>
    </>
  )
}
