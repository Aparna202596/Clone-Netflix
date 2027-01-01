import { useRef, useState } from 'react'
import './RankedRow.css'

function RankedRow({ items }) {
  const listRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const handleScroll = () => {
    const list = listRef.current
    setAtStart(list.scrollLeft <= 5)
    setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 5)
  }

  const slide = (direction) => {
    const list = listRef.current
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="ranked-wrap">
      <button
        type="button"
        className="ranked__arrow ranked__arrow--left"
        aria-label="Previous titles"
        disabled={atStart}
        onClick={() => slide(-1)}
      >
        ‹
      </button>

      <ol className="ranked" ref={listRef} onScroll={handleScroll}>
        {items.map((item, index) => (
          <li key={item.id}>
            <img src={item.portraitUrl} alt={item.title} loading="lazy" />
            <span aria-hidden="true">{index + 1}</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className="ranked__arrow ranked__arrow--right"
        aria-label="Next titles"
        disabled={atEnd}
        onClick={() => slide(1)}
      >
        ›
      </button>
    </div>
  )
}

export default RankedRow