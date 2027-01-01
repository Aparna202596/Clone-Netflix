import { Link } from 'react-router'
import './LandingFooter.css'

const REPO = 'https://github.com/Aparna202596/Clone-Netflix'

// Listed row by row, four to a row
const LINKS = [
  ['FAQ', '#faq'],
  ['Help Center', `${REPO}#readme`],
  ['Account', '/login'],
  ['Media Center', '/media-center'],
  ['Investor Relations', '/investors'],
  ['Jobs', '/jobs'],
  ['Redeem Gift Cards', '/gift-cards'],
  ['Buy Gift Cards', '/buy-gift-cards'],
  ['Way to Watch', '/my-list'],
  ['Terms of Use', '/terms-of-use'],
  ['Privacy', '/privacy'],
  ['Cookie Preferences', `/cookie-preferences`],
  ['Corporate Information', 'https://www.themoviedb.org'],
  ['Contact Us', '/contact'],
  ['Speed Test', '/speed-test'],
  ['Legal Notices', '/legal-notices'],
  ['Only on Netflix', '/only-on-netflix'],
]

function LandingFooter() {
  return (
    <footer className="landing-footer">
      <p>
        Questions? Call <u>800 035 702473</u>
      </p>

      <ul>
        {LINKS.map(([label, href]) => (
          <li key={label}>
            {href.startsWith('/') ? <Link to={href}>{label}</Link> : <a href={href}>{label}</a>}
          </li>
        ))}
      </ul>

      <select aria-label="Language">
        <option>English</option>
      </select>

      <p><b>Netflix United Arab Emirates</b></p>
      <p className="landing-footer__note">
        This page is protected by Google reCAPTCHA to ensure you're not a bot.
      </p>
    </footer>
  )
}

export default LandingFooter