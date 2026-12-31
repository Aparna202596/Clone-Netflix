import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Message from './pages/Message'
import AuthPage from './pages/AuthPage'
import Details from './pages/Details'
import { movieRows, newRows, tvRows } from './api/requests'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <AuthPage key="login" mode="login" /> },
      { path: 'signup', element: <AuthPage key="signup" mode="signup" /> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'tv-shows',
            element: <Browse key="tv-shows" heading="TV Shows" requests={tvRows} />,
          },
          {
            path: 'movies',
            element: <Browse key="movies" heading="Movies" requests={movieRows} />,
          },
          {
            path: 'new',
            element: <Browse key="new" heading="New & Popular" requests={newRows} />,
          },
          {
            path: 'my-list',
            element: <Message heading="My List" text="Your saved titles will appear here." />,
          },
          { path: 'title/:mediaType/:tmdbId', element: <Details /> },          
        ],
      },
      {
        path: '*',
        element: <Message heading="Page not found" text="That address does not exist." />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App