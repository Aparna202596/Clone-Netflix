import { Link } from 'react-router'
import './MovieCard.css'

function MovieCard({ movie }) {
  const { title, type, year, hue, posterUrl, link } = movie

  return (
    <Link to={link} className="card" style={{ '--hue': hue }}>
      {posterUrl && <img className="card__image" src={posterUrl} alt="" loading="lazy" />}
      <div className="card__info">
        <h3 className="card__title">{title}</h3>
        <p className="card__meta">
          {type} | {year}
        </p>
      </div>
    </Link>
  )
}

export default MovieCard