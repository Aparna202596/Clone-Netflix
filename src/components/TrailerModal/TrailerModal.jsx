import { useEffect, useRef } from 'react'
import './TrailerModal.css'

function TrailerModal({ videoKey, name, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog ref={dialogRef} className="trailer" onClose={onClose}>
      <button type="button" className="trailer__close" onClick={onClose}>
        Close ✕
      </button>
      <iframe
        className="trailer__video"
        src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1`}
        title={`${name} trailer`}
        allow="autoplay; encrypted-media; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </dialog>
  )
}

export default TrailerModal