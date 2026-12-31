import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Button from '../components/Button/Button'
import TrailerModal from '../components/TrailerModal/TrailerModal'
import { useDetails } from '../hooks/useDetails'
import { useMyList } from '../hooks/useMyList'
import { ErrorMessage, Loading } from '../components/Status/Status'
import './Details.css'

function Details() {
  const { mediaType, tmdbId } = useParams()
  const navigate = useNavigate()
  const { isSaved, toggle } = useMyList()
  const [showTrailer, setShowTrailer] = useState(false)
  const { title, loading, error } = useDetails(mediaType, tmdbId)

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const facts = [title.type, title.year, title.rating, title.duration]

  return (
    <article className="details">
      {title.backdropUrl && (
        <img className="details__image" src={title.backdropUrl} alt="" />
      )}

      <div className="details__content">
        <button type="button" className="details__back" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>{title.title}</h1>
        <p className="details__facts">{facts.filter(Boolean).join(' | ')}</p>
        <p className="details__facts">{title.genres.join(', ')}</p>
        <p>{title.description || 'No description available.'}</p>
        <div>
          <Button variant="secondary" onClick={() => toggle(title)}>
            {isSaved(title.id) ? '✓ Remove from My List' : '+ Add to My List'}
          </Button>
        </div>
        {title.trailerKey ? (
          <div>
            <Button onClick={() => setShowTrailer(true)}>▶ Play trailer</Button>
          </div>
        ) : (
          <p className="details__facts">No trailer available.</p>
        )}
      </div>

      {showTrailer && (
        <TrailerModal
          videoKey={title.trailerKey}
          name={title.title}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </article>
  )
}

export default Details