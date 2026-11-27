'use client'

import { useEffect, useRef } from 'react'
import { Saucer } from './Icons'

export default function Cursor() {
  const ufo = useRef(null)

  useEffect(() => {
    const media = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    const node = ufo.current
    let frame = 0
    let visible = false
    let x, y, targetX, targetY

    function follow() {
      x += (targetX - x) * 0.16
      y += (targetY - y) * 0.16
      node.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
      frame = Math.abs(x - targetX) + Math.abs(y - targetY) > 0.4 ? requestAnimationFrame(follow) : 0
    }
    function hide() {
      visible = false
      node.classList.remove('visible')
      cancelAnimationFrame(frame)
      frame = 0
    }
    function move(event) {
      if (!media.matches || event.pointerType === 'touch') {
        hide()
        return
      }
      targetX = Math.min(innerWidth - 24, event.clientX + 16)
      targetY = Math.min(innerHeight - 24, event.clientY + 15)
      if (!visible) {
        x = targetX
        y = targetY
        visible = true
        node.classList.add('visible')
      }
      if (!frame) frame = requestAnimationFrame(follow)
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

  return <div className="ufo-cursor" aria-hidden="true" ref={ufo}><Saucer size={21} /></div>
}
