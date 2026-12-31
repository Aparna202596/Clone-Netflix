import { ErrorMessage, Loading } from '../components/Status/Status'
import MovieRow from '../components/MovieRow/MovieRow'
import { useRows } from '../hooks/useRows'

function Browse({ heading, requests }) {
  const { rows, loading, error } = useRows(requests)

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="page">
      <h1 className="page__title">{heading}</h1>
      {rows.map((row) => (
        <MovieRow key={row.name} title={row.name} items={row.items} />
      ))}
    </div>
  )
}

export default Browse