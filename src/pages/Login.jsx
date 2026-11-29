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
    <Card className="mx-auto mt-8 max-w-sm">
      <h1 className="text-2xl font-bold">Welcome</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Enter your name to open your tracker. No password needed.
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormInput
          label="Name"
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
  )
}
