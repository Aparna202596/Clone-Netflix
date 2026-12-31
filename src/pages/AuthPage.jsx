import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import './AuthPage.css'

const ERRORS = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'Use a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
}

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

function AuthPage({ mode }) {
  const { user, loading, signup, login, resetPassword } = useAuth()
  const location = useLocation()
  const [step, setStep] = useState(location.state?.email ? 'password' : 'email')
  const [email, setEmail] = useState(location.state?.email ?? '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  const isSignup = mode === 'signup'
  const isEmailStep = step === 'email'

  if (loading) return <div className="page page--message">Loading...</div>
  if (user) return <Navigate to={location.state?.from ?? '/'} replace />

  const showError = (err) =>
    setError(ERRORS[err.code] ?? `Something went wrong (${err.code ?? err.message}).`)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')

    if (!EMAIL_PATTERN.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (isEmailStep) {
      setStep('password')
      return
    }

    if (password.length < 6) {
      setError('Your password needs at least 6 characters.')
      return
    }

    setBusy(true)
    try {
      await (isSignup ? signup : login)(email, password)
    } catch (err) {
      showError(err)
      setBusy(false)
    }
  }

  const handleReset = async () => {
    setError('')
    setNotice('')

    if (!EMAIL_PATTERN.test(email)) {
      setError('Enter your email above first.')
      return
    }

    try {
      await resetPassword(email)
      setNotice('If that account exists, a reset link is on its way.')
    } catch (err) {
      showError(err)
    }
  }

  const changeEmail = () => {
    setStep('email')
    setPassword('')
    setError('')
  }

  return (
    <div className="page auth">
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1>
        <p className="auth__subtitle">
          {isSignup ? 'Already a member? ' : 'New here? '}
          <Link to={isSignup ? '/login' : '/signup'} state={location.state}>
            {isSignup ? 'Sign in' : 'Create an account'}
          </Link>
        </p>

        {isEmailStep ? (
          <input
            key="email"
            className="auth__input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            aria-label="Email address"
            aria-invalid={Boolean(error)}
            autoComplete="email"
          />
        ) : (
          <>
            <p className="auth__subtitle">
              {email}{' '}
              <button type="button" className="auth__text-button" onClick={changeEmail}>
                Change
              </button>
            </p>
            <input
              key="password"
              className="auth__input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              aria-label="Password"
              aria-invalid={Boolean(error)}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              autoFocus
            />
          </>
        )}

        {error && <p className="auth__error" role="alert">ⓧ {error}</p>}
        {notice && <p className="auth__subtitle" role="status">{notice}</p>}

        <button type="submit" className="auth__submit" disabled={busy}>
          {isEmailStep && 'Continue'}
          {!isEmailStep && (busy ? 'Please wait...' : isSignup ? 'Sign Up' : 'Sign In')}
        </button>

        <button
          type="button"
          className="auth__text-button"
          aria-expanded={showHelp}
          onClick={() => setShowHelp((shown) => !shown)}
        >
          Need help? {showHelp ? '▴' : '▾'}
        </button>

        {showHelp && (
          <button type="button" className="auth__text-button auth__link" onClick={handleReset}>
            Forgot password?
          </button>
        )}
      </form>
    </div>
  )
}

export default AuthPage