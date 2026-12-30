import { useRef } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import './MovieRow.css'

function MovieRow({ title, items }) {
  const sliderRef = useRef(null)

  const slide = (direction) => {
    const slider = sliderRef.current
    slider.scrollBy({ left: direction * slider.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className="row">
      <h2 className="row__title">{title}</h2>

      <div className="row__wrapper">
        <button
          type="button"
          className="row__arrow row__arrow--left"
          aria-label={`Scroll ${title} left`}
          onClick={() => slide(-1)}
        >
          ‹
        </button>

        <div className="row__slider" ref={sliderRef}>
          {items.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <button
          type="button"
          className="row__arrow row__arrow--right"
          aria-label={`Scroll ${title} right`}
          onClick={() => slide(1)}
        >
          ›
        </button>
      </div>
    </section>
  )
}

export default MovieRow