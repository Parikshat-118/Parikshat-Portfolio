'use client'

import { useEffect, useRef } from 'react'
import { Icon, OrbitMark } from './Icons'
import { flyby } from './introLayout'
import { createSky } from './introSky'

function SolarFlyby() {
  const stage = useRef(null)
  const background = useRef(null)
  const foreground = useRef(null)

  useEffect(() => {
    const bounds = stage.current
    const sky = createSky(background.current)
    if (!sky) return
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const start = performance.now()
    let disposed = false
    let renderer, width, height, ratio
    let frame = 0
    let previous = 0

    function resize() {
      width = Math.max(1, bounds.clientWidth)
      height = Math.max(1, bounds.clientHeight)
      ratio = Math.min(devicePixelRatio, 1.4, Math.sqrt(1_650_000 / (width * height)))
      sky.resize(width, height, ratio)
      renderer?.resize(width, height, ratio)
    }

    function move(event) {
      pointer.targetX = event.clientX / width * 2 - 1
      pointer.targetY = event.clientY / height * 2 - 1
    }

    function paint(now) {
      frame = requestAnimationFrame(paint)
      if (now - previous < 29) return
      previous = now
      const time = (now - start) / 1000
      pointer.x += (pointer.targetX - pointer.x) * .14
      pointer.y += (pointer.targetY - pointer.y) * .14
      const planets = flyby(width, height, time, pointer)
      sky.paint(width, height, time, pointer, planets, Boolean(renderer))
      renderer?.render(width, height, time, planets)
    }

    async function enableTextures() {
      try {
        const [T, { createPlanets }] = await Promise.all([import('three'), import('./introPlanets')])
        if (disposed) return
        renderer = createPlanets(T, foreground.current)
        renderer.resize(width, height, ratio)
      } catch {
        // The canvas sky also draws the moving planets when WebGL is unavailable.
      }
    }

    const observer = new ResizeObserver(resize)
    resize()
    observer.observe(bounds)
    bounds.addEventListener('pointermove', move, { passive: true })
    frame = requestAnimationFrame(paint)
    enableTextures()

    return () => {
      disposed = true
      observer.disconnect()
      bounds.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
      renderer?.close()
    }
  }, [])

  return <div className="solar-stage" ref={stage} aria-hidden="true">
    <canvas className="solar-sky" ref={background} />
    <canvas className="solar-planets" ref={foreground} />
  </div>
}

export default function Entry({ leave }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const remaining = Math.max(0, window.lunarIntroUntil - performance.now())
    if (!remaining) {
      leave()
      return
    }
    dialog.showModal()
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

  return <dialog ref={ref} className="entry" aria-label="Opening Lunarfolio" onCancel={event => { event.preventDefault(); leave() }}>
    <SolarFlyby />
    <div className="load-mark"><OrbitMark size={37} /><span>LUNARFOLIO</span></div>
    <span className="intro-status" role="status">Opening Lunarfolio</span>
    <button type="button" className="intro-skip" onClick={leave}>Skip intro <Icon name="arrow" size={15} /></button>
  </dialog>
}
