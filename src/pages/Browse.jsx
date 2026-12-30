import MovieRow from '../components/MovieRow/MovieRow'

function Browse({ heading, rows }) {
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