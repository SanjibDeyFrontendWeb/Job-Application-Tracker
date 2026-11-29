import { useParams } from 'react-router'

export default function ApplicationForm() {
  const { id } = useParams()

  return (
    <>
      <h1 className="text-2xl font-bold">{id ? 'Edit Application' : 'Add Application'}</h1>
      <p className="mt-2 text-slate-500">The application form will go here.</p>
    </>
  )
}
