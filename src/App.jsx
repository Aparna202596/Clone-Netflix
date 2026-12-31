import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { ErrorMessage } from './components/Status/Status'
import { movieRows, newRows, tvRows } from './api/requests'

import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import Start from './pages/Start'
import Browse from './pages/Browse'
import Message from './pages/Message'
import AuthPage from './pages/AuthPage'
import Details from './pages/Details'
import Search from './pages/Search'
import MyList from './pages/MyList'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
        errorElement: <ErrorMessage message="This page could not be displayed." />,
    children: [
      { index: true, element: <Start /> },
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
          { path: 'my-list', element: <MyList /> },
          { path: 'search', element: <Search /> },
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