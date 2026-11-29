import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import Button from '../components/Button.jsx'
import FormInput from '../components/FormInput.jsx'
import Icon from '../components/Icon.jsx'
import LoginPanel from '../components/LoginPanel.jsx'
import { useAuth } from '../hooks/useAuth.js'

export default function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  // Once a user exists, go back to the page they wanted
  if (user) {
    return <Navigate to={location.state?.from ?? '/dashboard'} replace />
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
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-brand-900/10 lg:my-4 lg:min-h-[36rem] lg:grid-cols-2 dark:border-stone-800 dark:bg-stone-900 dark:shadow-none">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:py-14">
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-3xl font-bold sm:text-4xl">Welcome to your tracker</h1>
          <p className="mt-3 leading-relaxed text-stone-600 dark:text-stone-300">
            Enter your name to continue and pick up where you left off.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <FormInput
              label="Your name"
              large
              placeholder="e.g. Priya Sharma"
              value={name}
              error={error}
              autoComplete="name"
              autoFocus
              maxLength={40}
              onChange={(event) => {
                setName(event.target.value)
                setError('')
              }}
            />
            <Button type="submit" size="lg" className="group w-full">
              Open my tracker
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
            </Button>
          </form>

          <div className="mt-6 flex gap-3 rounded-xl bg-brand-50 p-4 dark:bg-stone-800">
            <Icon name="shield" className="size-5 text-brand-600 dark:text-brand-300" />
            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              No password and no account needed. Your name and applications stay in this browser.
            </p>
          </div>

          <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
            Just looking around?{' '}
            <Link to="/" className="font-semibold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300">
              Back to home
            </Link>
          </p>
        </div>
      </div>

      {/* After the form in the code, so the h1 comes first; on wide screens it sits on the left */}
      <LoginPanel className="hidden lg:order-first lg:block" />
    </div>
  )
}
