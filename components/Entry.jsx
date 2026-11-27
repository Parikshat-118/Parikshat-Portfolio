'use client'

import { useEffect, useRef } from 'react'
import { Icon } from './Icons'
import { createSky } from './introSky'

function NightSky() {
  const canvas = useRef(null)

  useEffect(() => {
    const node = canvas.current
    const sky = createSky(node)
    if (!sky) return
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const start = performance.now()
    let width, height
    let frame = 0
    let previous = 0

    function resize() {
      width = Math.max(1, node.clientWidth)
      height = Math.max(1, node.clientHeight)
      const ratio = Math.min(devicePixelRatio, 1.4, Math.sqrt(1_650_000 / (width * height)))
      sky.resize(width, height, ratio)
      sky.paint(width, height, (performance.now() - start) / 1000, pointer)
    }

    function move(event) {
      pointer.targetX = event.clientX / width * 2 - 1
      pointer.targetY = event.clientY / height * 2 - 1
    }

    function paint(now) {
      frame = requestAnimationFrame(paint)
      if (now - previous < 29) return
      previous = now
      pointer.x += (pointer.targetX - pointer.x) * .1
      pointer.y += (pointer.targetY - pointer.y) * .1
      sky.paint(width, height, (now - start) / 1000, pointer)
    }

    const observer = new ResizeObserver(resize)
    resize()
    observer.observe(node)
    node.addEventListener('pointermove', move, { passive: true })
    frame = requestAnimationFrame(paint)

    return () => {
      observer.disconnect()
      node.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas className="intro-sky" ref={canvas} aria-hidden="true" />
}

export default function Entry({ leave }) {
  const ref = useRef(null)
  const title = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const remaining = Math.max(0, window.lunarIntroUntil - performance.now())
    if (!remaining) {
      leave()
      return
    }
    dialog.showModal()
    title.current.focus({ preventScroll: true })
    delete document.documentElement.dataset.entryLoading
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: Math.min(420, remaining), delay: Math.max(0, remaining - 420), fill: 'forwards',
    })
    const finish = setTimeout(leave, remaining)
    return () => {
      clearTimeout(finish)
      fade.cancel()
      dialog.close()
      document.body.style.overflow = overflow
    }
  }, [leave])

  return (
    <dialog ref={ref} className="entry" aria-labelledby="intro-title"
      onCancel={event => { event.preventDefault(); leave() }}>
      <span id="intro-title" className="intro-title" ref={title} tabIndex={-1}>Opening Lunarfolio</span>
      <NightSky />
      <a className="intro-credit" href="https://www.eso.org/public/images/eso0932a/" target="_blank" rel="noreferrer">
        ESO/S. Brunier <span>· color adapted</span>
      </a>
      <button type="button" className="intro-skip" onClick={leave}>Skip intro <Icon name="arrow" size={15} /></button>
    </dialog>
  )
}
