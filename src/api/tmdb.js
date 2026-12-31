const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const image = (path, size) => (path ? `${IMAGE_URL}/${size}${path}` : '')

function toItem(result, fallbackType) {
  const type = result.media_type ?? fallbackType
  const date = result.release_date || result.first_air_date || ''

  return {
    id: `${type}-${result.id}`,
    link: `/title/${type}/${result.id}`,
    title: result.title ?? result.name,
    type: type === 'tv' ? 'Series' : 'Movie',
    year: date.slice(0, 4),
    hue: result.id % 360,
    portraitUrl: image(result.poster_path, 'w342'),
    posterUrl: image(result.backdrop_path, 'w500'),
    backdropUrl: image(result.backdrop_path, 'w1280'),
    description: result.overview,
    rating: result.vote_average ? `${result.vote_average.toFixed(1)}/10` : '',
    duration: '',
    genres: [],
  }
}

async function request(path, params) {
  const query = new URLSearchParams({ api_key: API_KEY, ...params })
  let response

  try {
    response = await fetch(`${API_URL}${path}?${query}`)
  } catch {
    throw new Error('Could not reach TMDB. Check your internet connection.')
  }

  if (!response.ok) {
    if (response.status === 401) throw new Error('TMDB rejected the API key.')
    if (response.status === 404) throw new Error('That title could not be found.')
    throw new Error(`TMDB request failed (${response.status})`)
  }

  return response.json()
}

async function fetchRow({ name, path, type, params }) {
  const data = await request(path, params)
  const items = data.results
    .filter((result) => result.media_type !== 'person')
    .map((result) => toItem(result, type))

  return { name, items }
}

export const fetchRows = (requests) => Promise.all(requests.map(fetchRow))

export async function fetchDetails(type, id) {
  const data = await request(`/${type}/${id}`, { append_to_response: 'videos' })
  const seasons = data.number_of_seasons

  let duration = data.runtime ? `${data.runtime} min` : ''
  if (seasons) duration = `${seasons} season${seasons > 1 ? 's' : ''}`

  const videos = data.videos.results.filter((video) => video.site === 'YouTube')
  const trailer =
    videos.find((video) => video.type === 'Trailer') ??
    videos.find((video) => video.type === 'Teaser')

  return {
    ...toItem(data, type),
    trailerKey: trailer?.key ?? '',
    duration,
    genres: data.genres.map((genre) => genre.name),
  }
}

export async function searchTitles(query) {
  const data = await request('/search/multi', { query })

  return data.results
    .filter((result) => result.media_type !== 'person')
    .map((result) => toItem(result))
}