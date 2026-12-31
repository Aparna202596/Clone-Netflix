import { useEffect, useState } from 'react'
import { fetchDetails } from '../api/tmdb'

export function useDetails(type, id) {
  const [state, setState] = useState({ title: null, loading: true, error: '' })

  useEffect(() => {
    let ignore = false

    fetchDetails(type, id)
      .then((title) => {
        if (!ignore) setState({ title, loading: false, error: '' })
      })
      .catch((err) => {
        if (!ignore) setState({ title: null, loading: false, error: err.message })
      })

    return () => {
      ignore = true
    }
  }, [type, id])

  return state
}