import { useEffect, useState } from 'react'
import { fetchRows } from '../api/tmdb'

export function useRows(requests) {
  const [state, setState] = useState({ rows: [], loading: true, error: '' })

  useEffect(() => {
    let ignore = false

    fetchRows(requests)
      .then((rows) => {
        if (!ignore) setState({ rows, loading: false, error: '' })
      })
      .catch((err) => {
        if (!ignore) setState({ rows: [], loading: false, error: err.message })
      })

    return () => {
      ignore = true
    }
  }, [requests])

  return state
}