import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import MovieRow from './components/MovieRow/MovieRow'
import { featured } from './data/featured'
import { categories } from './data/movies'

function App() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero movie={featured} />
        <div className="rows">
          {categories.map((category) => (
            <MovieRow key={category.name} title={category.name} items={category.items} />
          ))}
        </div>
      </main>
    </>
  )
}

export default App