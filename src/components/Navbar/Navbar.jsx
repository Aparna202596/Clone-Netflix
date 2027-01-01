import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import Logo from '../Logo/Logo'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'TV Shows', to: '/tv-shows' },
  { label: 'Movies', to: '/movies' },
  { label: 'New & Popular', to: '/new' },
  { label: 'My List', to: '/my-list' },
  { label: 'Search', to: '/search' },
]

function Navbar() {
  const { user, loading, logout } = useAuth()
  const { pathname } = useLocation()
  const isLanding = !user && pathname === '/'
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
    <header
      className={`navbar ${isLanding ? 'navbar--landing' : isSolid ? 'navbar--solid' : ''}`}
    >
      <Logo />

      {user && (
        <>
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
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className="navbar__link"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </>
      )}

      <div className="navbar__account">
        {isLanding && (
          <select className="navbar__language" aria-label="Language">
            <option>English</option>
          </select>
        )}
        {!loading && user && (
          <button type="button" className="navbar__auth" onClick={logout}>
            Sign Out
          </button>
        )}
        {!loading && !user && (
          <Link to="/login" className="navbar__auth">
            Sign In
          </Link>
        )}
      </div>
    </header>
  )
}

export default Navbar