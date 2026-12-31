import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import TitleGrid from '../components/TitleGrid/TitleGrid'
import { searchTitles } from '../api/tmdb'

function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const term = query.trim()
  const [result, setResult] = useState({ term: '', items: [], error: '' })

  useEffect(() => {
    if (!term) return undefined

    let ignore = false
    const timer = setTimeout(() => {
      searchTitles(term)
        .then((items) => {
          if (!ignore) setResult({ term, items, error: '' })
        })
        .catch((err) => {
          if (!ignore) setResult({ term, items: [], error: err.message })
        })
    }, 400)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [term])

  const loading = term && result.term !== term
  const ready = term && !loading

  return (
    <div className="page">
      <h1 className="page__title">Search</h1>
      <input
        className="search"
        type="search"
        value={query}
        onChange={(event) =>
          setParams(event.target.value ? { q: event.target.value } : {}, { replace: true })
        }
        placeholder="Movies and TV shows"
        aria-label="Search movies and TV shows"
        autoFocus
      />

      {loading && <p className="page__title">Searching...</p>}
      {ready && result.error && <p className="page__title" role="alert">{result.error}</p>}
      {ready && !result.error && result.items.length === 0 && (
        <p className="page__title">No results found.</p>
      )}
      {ready && <TitleGrid items={result.items} />}
    </div>
  )
}

export default Search