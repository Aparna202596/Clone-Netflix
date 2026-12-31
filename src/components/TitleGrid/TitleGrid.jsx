import MovieCard from '../MovieCard/MovieCard'
import './TitleGrid.css'

function TitleGrid({ items }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <MovieCard key={item.id} movie={item} />
      ))}
    </div>
  )
}

export default TitleGrid