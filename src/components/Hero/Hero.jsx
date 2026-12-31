import { useState } from 'react'
import Button from '../Button/Button'
import './Hero.css'

function Hero({ movie }) {
  const [showInfo, setShowInfo] = useState(false)
  const { title, year, rating, duration, genres, description, backdropUrl } = movie

  const backgroundStyle = backdropUrl
    ? { backgroundImage: `url(${backdropUrl})` }
    : undefined

  return (
    <section className="hero" style={backgroundStyle}>
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <p className="hero__description">{description}</p>

        <div className="hero__actions">
          <Button>▶ Play</Button>
          <Button
            variant="secondary"
            aria-expanded={showInfo}
            onClick={() => setShowInfo((shown) => !shown)}
          >
            {showInfo ? 'Less info' : 'More info'}
          </Button>
        </div>

        {showInfo && (
          <p className="hero__info">
                        {[year, rating, duration, genres.join(', ')].filter(Boolean).join(' | ')}
          </p>
        )}
      </div>
    </section>
  )
}

export default Hero