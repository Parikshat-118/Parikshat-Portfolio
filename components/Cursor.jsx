'use client'

import { useEffect, useRef } from 'react'
import { Saucer } from './Icons'

const ringResponseMs = 43
const ufoResponseMs = 320

export default function Cursor() {
  const ring = useRef(null)
  const ufo = useRef(null)

  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const ringNode = ring.current
    const ufoNode = ufo.current
    const ringPosition = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const ufoPosition = { ...ringPosition }
    let frame = 0
    let lastFrame = 0
    let visible = false

    function draw(node, position, elapsed, responseMs) {
      const step = 1 - Math.exp(-elapsed / responseMs)
      position.x += (position.targetX - position.x) * step
      position.y += (position.targetY - position.y) * step
      const moving = Math.hypot(position.targetX - position.x, position.targetY - position.y) > 0.5
      if (!moving) {
        position.x = position.targetX
        position.y = position.targetY
      }
      node.style.transform = 'translate3d(' + position.x + 'px,' + position.y + 'px,0)'
      return moving
    }

    function follow(time) {
      const elapsed = Math.max(0, time - lastFrame)
      lastFrame = time
      const ringMoving = draw(ringNode, ringPosition, elapsed, ringResponseMs)
      const ufoMoving = draw(ufoNode, ufoPosition, elapsed, ufoResponseMs)
      frame = ringMoving || ufoMoving ? requestAnimationFrame(follow) : 0
    }

    function hide() {
      visible = false
      ringNode.classList.remove('visible')
      ufoNode.classList.remove('visible')
      cancelAnimationFrame(frame)
      frame = 0
    }

    function move(event) {
      const target = event.target
      if (!media.matches || event.pointerType === 'touch' || target.closest?.('dialog')) {
        hide()
        return
      }

      ringPosition.targetX = event.clientX
      ringPosition.targetY = event.clientY
      ufoPosition.targetX = event.clientX < innerWidth - 40 ? event.clientX + 16 : event.clientX - 30
      ufoPosition.targetY = event.clientY < innerHeight - 40 ? event.clientY + 15 : event.clientY - 30
      ringNode.classList.toggle('hovering', Boolean(target.closest?.('a,button')))
      if (!visible) {
        for (const position of [ringPosition, ufoPosition]) {
          position.x = position.targetX
          position.y = position.targetY
        }
        visible = true
        ringNode.classList.add('visible')
        ufoNode.classList.add('visible')
      }
      if (!frame) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    media.addEventListener('change', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      media.removeEventListener('change', hide)
    }
  }, [])

  return <>
    <div className="orbit-cursor" aria-hidden="true" ref={ring}><i /></div>
    <div className="ufo-cursor" aria-hidden="true" ref={ufo}><Saucer size={21} /></div>
  </>
}
