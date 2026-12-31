import { Link } from 'react-router'
import '../Button/Button.css'
import './Hero.css'

function Hero({ movie }) {
  const { title, description, backdropUrl, link } = movie

  const backgroundStyle = backdropUrl
    ? { backgroundImage: `url(${backdropUrl})` }
    : undefined

  return (
    <section className="hero" style={backgroundStyle}>
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <p className="hero__description">{description}</p>

        <div className="hero__actions">
          <Link to={link} className="button button--primary">
            More info
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero