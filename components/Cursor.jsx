'use client'
import {useEffect,useRef} from 'react'
export default function Cursor() {
  const ring = useRef(null)
  useEffect(() => {
    const query = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const node = ring.current
    let frame = 0
    let x = 0, y = 0, targetX = 0, targetY = 0, initialized = false
    function follow() {
      x += (targetX - x) * 0.32
      y += (targetY - y) * 0.32
      node.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
      frame = Math.abs(x - targetX) + Math.abs(y - targetY) > 0.5 ? requestAnimationFrame(follow) : 0
    }
    function move(event) {
      if (!query.matches || event.pointerType === 'touch' || event.target.closest('dialog')) { hide(); return }
      targetX = event.clientX; targetY = event.clientY
      if (!initialized) { x = targetX; y = targetY; initialized = true }
      node.classList.add('visible')
      node.classList.toggle('hovering', Boolean(event.target.closest('a,button')))
      if (!frame) frame = requestAnimationFrame(follow)
    }
    function hide() { node.classList.remove('visible'); initialized = false }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])
  return <div className="orbit-cursor" aria-hidden="true" ref={ring}><i /></div>
}

