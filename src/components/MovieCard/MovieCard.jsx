import './MovieCard.css'

function MovieCard({ movie }) {
  const { title, type, year, hue, posterUrl } = movie

  return (
    <article
      className="card"
      style={{ '--hue': hue }}
      tabIndex={0}
    >
      {posterUrl && <img className="card__image" src={posterUrl} alt="" loading="lazy" />}
      <div className="card__info">
        <h3 className="card__title">{title}</h3>
        <p className="card__meta">
          {type} | {year}
        </p>
      </div>
    </article>
  )
}

export default MovieCard