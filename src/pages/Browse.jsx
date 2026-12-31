import MovieRow from '../components/MovieRow/MovieRow'
import { useRows } from '../hooks/useRows'

function Browse({ heading, requests }) {
  const { rows, loading, error } = useRows(requests)

  return (
    <div className="page">
      <h1 className="page__title">{heading}</h1>
      {loading && <p className="page__title">Loading...</p>}
      {error && <p className="page__title" role="alert">{error}</p>}
      {rows.map((row) => (
        <MovieRow key={row.name} title={row.name} items={row.items} />
      ))}
    </div>
  )
}

export default Browse