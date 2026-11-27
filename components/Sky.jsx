'use client'

import { useEffect, useRef, useState } from 'react'
import { homePhotos, photoUrl, sectionPhotos } from './scenes'

export default function Sky({ page }) {
  const [homePhoto, setHomePhoto] = useState(homePhotos[0])
  const [section, setSection] = useState('')
  const [ready, setReady] = useState({})
  const [shown, setShown] = useState(null)
  const next = sectionPhotos[page || section] || homePhoto
  const backdrop = useRef(null)

  useEffect(() => {
    setHomePhoto(document.documentElement.dataset.homePhoto || homePhotos[0])
    // The browser can finish fetching preloaded images before React hydrates.
    const cached = Object.fromEntries([...backdrop.current.querySelectorAll('img')]
      .filter(image => image.complete && image.naturalWidth)
      .map(image => [image.dataset.name, true]))
    setReady(previous => ({ ...previous, ...cached }))
  }, [])

  useEffect(() => {
    if (page) return
    const sections = [...document.querySelectorAll('main [data-photo-section]')]
    let frame = 0

    function check() {
      frame = 0
      const marker = innerHeight * 0.53
      const current = sections.filter(node => node.getBoundingClientRect().top <= marker).at(-1)
      setSection(current?.dataset.photoSection || '')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(check)
    }

    const resize = new ResizeObserver(schedule)
    const main = document.querySelector('main')
    if (main) resize.observe(main)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [page])

  useEffect(() => {
    if (ready[next]) setShown(next)
  }, [next, ready])

  return (
    <div ref={backdrop} className="sky-backdrop" data-photo={shown || undefined} aria-hidden="true">
      {[...homePhotos, ...Object.values(sectionPhotos)].map(photo => (
        <img
          key={photo}
          data-name={photo}
          className={'sky-layer' + (photo === shown ? ' sky-layer-visible' : '')}
          alt=""
          src={photoUrl(photo)}
          fetchPriority={photo === next ? 'high' : 'low'}
          onLoad={() => setReady(loaded => loaded[photo] ? loaded : { ...loaded, [photo]: true })}
        />
      ))}
    </div>
  )
}
