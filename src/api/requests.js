const trending = (type) => ({ name: 'Trending', path: `/trending/${type}/week`, type })

const genre = (name, type, id) => ({
  name,
  path: `/discover/${type}`,
  type,
  params: { with_genres: id },
})

export const homeRows = [
  trending('all'),
  genre('Action', 'movie', 28),
  genre('Comedy', 'movie', 35),
  genre('Drama', 'movie', 18),
  genre('Thriller', 'movie', 53),
]

export const movieRows = [trending('movie'), ...homeRows.slice(1)]

// TMDB has no Thriller genre for TV, so Mystery is used
export const tvRows = [
  trending('tv'),
  genre('Action & Adventure', 'tv', 10759),
  genre('Comedy', 'tv', 35),
  genre('Drama', 'tv', 18),
  genre('Mystery', 'tv', 9648),
]

export const newRows = [
  { name: 'Now in Cinemas', path: '/movie/now_playing', type: 'movie' },
  { name: 'On the Air', path: '/tv/on_the_air', type: 'tv' },
]

export const landingRows = [trending('all')]