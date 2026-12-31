const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const image = (path, size) => (path ? `${IMAGE_URL}/${size}${path}` : '')

function toItem(result, fallbackType) {
  const type = result.media_type ?? fallbackType
  const date = result.release_date || result.first_air_date || ''

  return {
    id: `${type}-${result.id}`,
    title: result.title ?? result.name,
    type: type === 'tv' ? 'Series' : 'Movie',
    year: date.slice(0, 4),
    hue: result.id % 360,
    posterUrl: image(result.backdrop_path, 'w500'),
    backdropUrl: image(result.backdrop_path, 'w1280'),
    description: result.overview,
    rating: result.vote_average ? `${result.vote_average.toFixed(1)}/10` : '',
    duration: '',
    genres: [],
  }
}

async function fetchRow({ name, path, type, params }) {
  const query = new URLSearchParams({ api_key: API_KEY, ...params })
  const response = await fetch(`${API_URL}${path}?${query}`)

  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status})`)
  }

  const data = await response.json()
  const items = data.results
    .filter((result) => result.media_type !== 'person')
    .map((result) => toItem(result, type))

  return { name, items }
}

export const fetchRows = (requests) => Promise.all(requests.map(fetchRow))