import './Status.css'

export function Loading() {
  return (
    <div className="page page--message" role="status">
      <span className="spinner" />
      <p>Loading...</p>
    </div>
  )
}

export function ErrorMessage({ message }) {
  return (
    <div className="page page--message" role="alert">
      <h1>Something went wrong</h1>
      <p>{message}</p>
      <button type="button" className="retry" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  )
}