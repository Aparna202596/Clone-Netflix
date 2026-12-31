import './Footer.css'

const FOOTER_LINKS = [
  'Help Centre', 'Account', 'Devices', 'Ways to Watch',
  'Terms of Use', 'Privacy', 'Cookie Preferences', 'Contact Us',
]

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <ul className="footer__links">
        {FOOTER_LINKS.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <p className="footer__note">
        © {CURRENT_YEAR} Netflix. A learning project, not affiliated with Netflix.
      </p>
      <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </footer>
  )
}

export default Footer