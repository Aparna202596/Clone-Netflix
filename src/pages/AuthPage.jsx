import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import Button from '../components/Button/Button'
import { useAuth } from '../hooks/useAuth'
import './AuthPage.css'

const ERRORS = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase.',
}

function AuthPage({ mode }) {
  const { user, loading, signup, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const isSignup = mode === 'signup'
  const title = isSignup ? 'Sign Up' : 'Sign In'

  if (loading) return <div className="page page--message">Loading...</div>
  if (user) return <Navigate to="/" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)

    try {
      await (isSignup ? signup : login)(email, password)
    } catch (err) {
      setError(ERRORS[err.code] ?? 'Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <div className="page auth">
      <form className="auth__form" onSubmit={handleSubmit}>
        <h1>{title}</h1>

        {error && <p className="auth__error" role="alert">{error}</p>}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            minLength={6}
            required
          />
        </label>

        <Button type="submit" disabled={busy}>
          {busy ? 'Please wait...' : title}
        </Button>

        <p>
          {isSignup ? 'Already have an account? ' : 'New to StreamBox? '}
          <Link to={isSignup ? '/login' : '/signup'}>
            {isSignup ? 'Sign in' : 'Sign up'}
          </Link>
        </p>
      </form>
    </div>
  )
}

export default AuthPage