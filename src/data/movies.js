const make = (id, title, type, genre, year, hue, trending = false) => ({
  id, title, type, genre, year, hue, trending, posterUrl: '',
})

export const titles = [
  make(1, 'Iron Harbor', 'Movie', 'Action', 2025, 10, true),
  make(2, 'Skyline Run', 'Series', 'Action', 2026, 30),
  make(3, 'Zero Hour Convoy', 'Movie', 'Action', 2024, 350),
  make(4, 'Ember Squad', 'Series', 'Action', 2023, 45, true),
  make(5, 'Flatmates of Floor Nine', 'Series', 'Comedy', 2025, 55, true),
  make(6, 'The Wrong Wedding', 'Movie', 'Comedy', 2024, 320),
  make(7, 'Office Goat', 'Series', 'Comedy', 2026, 90),
  make(8, 'Two Left Feet', 'Movie', 'Comedy', 2023, 180),
  make(9, 'Paper Gardens', 'Movie', 'Drama', 2025, 140, true),
  make(10, 'The Long Monsoon', 'Series', 'Drama', 2024, 200),
  make(11, 'Letters to Amal', 'Movie', 'Drama', 2026, 280),
  make(12, 'Saltwater Family', 'Series', 'Drama', 2023, 220),
  make(13, 'Quiet Signal', 'Movie', 'Thriller', 2026, 260, true),
  make(14, 'Room 417', 'Series', 'Thriller', 2025, 0),
  make(15, 'The Seventh Witness', 'Movie', 'Thriller', 2024, 240),
  make(16, 'Night Ferry', 'Series', 'Thriller', 2023, 210),
]

const byGenre = (genre) => titles.filter((item) => item.genre === genre)

export const categories = [
  { name: 'Trending', items: titles.filter((item) => item.trending) },
  ...['Action', 'Comedy', 'Drama', 'Thriller'].map((genre) => ({
    name: genre,
    items: byGenre(genre),
  })),
]