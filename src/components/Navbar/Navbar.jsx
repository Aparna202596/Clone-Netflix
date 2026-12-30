import { useEffect, useState } from 'react'
import Logo from '../Logo/Logo'
import './Navbar.css'

const NAV_LINKS = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List']

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isSolid = isScrolled || isMenuOpen

  return (
    <header className={isSolid ? 'navbar navbar--solid' : 'navbar'}>
      <Logo />

      <button
        type="button"
        className="navbar__toggle"
        aria-expanded={isMenuOpen}
        aria-controls="main-menu"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? 'Close' : 'Menu'}
      </button>

      <nav
        id="main-menu"
        className={isMenuOpen ? 'navbar__menu navbar__menu--open' : 'navbar__menu'}
      >
        {NAV_LINKS.map((label) => (
          <a
            key={label}
            href="#home"
            className="navbar__link"
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="navbar__profile" aria-label="Profile">
        U
      </div>
    </header>
  )
}

export default Navbar