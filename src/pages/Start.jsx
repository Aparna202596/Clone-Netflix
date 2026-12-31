import { Loading } from '../components/Status/Status'
import { useAuth } from '../hooks/useAuth'
import Home from './Home'
import Landing from './Landing'

function Start() {
  const { user, loading } = useAuth()

  if (loading) return <Loading />

  return user ? <Home /> : <Landing />
}

export default Start