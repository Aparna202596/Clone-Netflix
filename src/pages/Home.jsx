import Hero from '../components/Hero/Hero'
import MovieRow from '../components/MovieRow/MovieRow'
import { useRows } from '../hooks/useRows'
import { homeRows } from '../api/requests'

function Home() {
  const { rows, loading, error } = useRows(homeRows)

  if (loading) return <div className="page page--message">Loading...</div>
  if (error) return <div className="page page--message" role="alert">{error}</div>

  const featured = rows[0].items.find((item) => item.backdropUrl)

  return (
    <>
      {featured && <Hero movie={featured} />}
      <div className="rows">
        {rows.map((row) => (
          <MovieRow key={row.name} title={row.name} items={row.items} />
        ))}
      </div>
    </>
  )
}

export default Home