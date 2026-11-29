import { useParams } from 'react-router'

export default function ApplicationDetail() {
  const { id } = useParams()

  return (
    <>
      <h1 className="text-2xl font-bold">Application Detail</h1>
      <p className="mt-2 text-slate-500">Details for application {id} will go here.</p>
    </>
  )
}
