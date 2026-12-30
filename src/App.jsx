import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import { featured } from './data/featured'

function App() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero movie={featured} />
        <section className="placeholder">
          <h2>Movie rows come next</h2>
        </section>
      </main>
    </>
  )
}

export default App