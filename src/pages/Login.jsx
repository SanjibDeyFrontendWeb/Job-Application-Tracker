import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormInput from '../components/FormInput.jsx'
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
    <div className="mx-auto mt-10 max-w-sm">
      <h1 className="text-3xl font-semibold">Open your tracker</h1>
      <p className="mt-2 text-stone-500 dark:text-stone-400">
        Tell us what to call you. There is no password and nothing is sent anywhere.
      </p>
      <Card className="mt-6 p-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormInput
            label="Your name"
            value={name}
            error={error}
            autoComplete="off"
            maxLength={40}
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
          />
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </Card>
    </div>
  )
}
