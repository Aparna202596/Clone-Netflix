import Hero from '../components/Hero/Hero'
import MovieRow from '../components/MovieRow/MovieRow'
import { featured } from '../data/featured'
import { categories } from '../data/movies'

function Home() {
  return (
    <>
      <Hero movie={featured} />
      <div className="rows">
        {categories.map((category) => (
          <MovieRow key={category.name} title={category.name} items={category.items} />
        ))}
      </div>
    </>
  )
}

export default Home