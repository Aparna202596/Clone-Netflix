import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import LandingFooter from '../components/Footer/LandingFooter'
import { useAuth } from '../hooks/useAuth'

function MainLayout() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const isLanding = !user && pathname === '/'

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      {isLanding ? <LandingFooter /> : <Footer />}
      <ScrollRestoration />
    </>
  )
}

export default MainLayout