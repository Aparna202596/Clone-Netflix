import { Link } from 'react-router'

function Message({ heading, text }) {
  return (
    <div className="page page--message">
      <h1>{heading}</h1>
      <p>{text}</p>
      <Link to="/">Back to Home</Link>
    </div>
  )
}

export default Message