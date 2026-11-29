import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

export default function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  // Once a user exists, leave the login page
  if (user) {
    return <Navigate to={location.state?.from ?? '/'} replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    login(name.trim())
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-bold">Job Tracker</h1>
        <p className="mt-1 text-sm text-slate-500">Enter your name to continue.</p>

        <label htmlFor="name" className="mt-6 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setError('')
          }}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="mt-4 w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Continue
        </button>
      </form>
    </div>
  )
}
