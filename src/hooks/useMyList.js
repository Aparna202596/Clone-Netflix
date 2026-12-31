import { useState } from 'react'
import { useAuth } from './useAuth'

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? []
  } catch {
    return []
  }
}

export function useMyList() {
  const { user } = useAuth()
  const key = `my-list-${user.uid}`
  const [list, setList] = useState(() => read(key))

  const isSaved = (id) => list.some((item) => item.id === id)

  const toggle = (title) => {
    const next = isSaved(title.id)
      ? list.filter((item) => item.id !== title.id)
      : [title, ...list]

    setList(next)
    localStorage.setItem(key, JSON.stringify(next))
  }

  return { list, isSaved, toggle }
}