import { useState } from 'react'
import { useNavigate } from 'react-router'

function EmailSignup() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/signup', { state: { email } })
  }

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <p>Ready to watch? Enter your email to create or restart your membership.</p>
      <div className="signup__row">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          aria-label="Email address"
        />
        <button type="submit">Get Started ›</button>
      </div>
    </form>
  )
}

export default EmailSignup