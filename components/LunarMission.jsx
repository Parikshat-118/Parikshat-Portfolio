'use client'

import { useEffect, useRef, useState } from 'react'
import Dialog from './Dialog'
import { Icon } from './Icons'

const beacons = [60, 210, 320]
const radius = 111
const circumference = 2 * Math.PI * radius
const tolerance = 28

function LunarGlobe({ reduced }) {
  const host = useRef(null)
  useEffect(() => {
    const mount = host.current
    let canceled = false
    let cleanup = () => {}
    async function start() {
      const THREE = await import('three')
      if (canceled) return
      let renderer
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
      } catch { return }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
      renderer.setSize(340, 340, false)
      renderer.setClearColor(0x000000, 0)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 20)
      camera.position.z = 4.4
      const geometry = new THREE.SphereGeometry(1, 64, 48)
      const texture = new THREE.TextureLoader().load('/media/moon-map.jpg', () => {
        if (!canceled) {
          mount.appendChild(renderer.domElement)
          renderer.render(scene, camera)
        }
      })
      texture.colorSpace = THREE.SRGBColorSpace
      const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 1 })
      const moon = new THREE.Mesh(geometry, material)
      moon.rotation.set(0.14, 3.9, -0.17)
      scene.add(moon, new THREE.AmbientLight(0xbec7da, 0.48))
      const sun = new THREE.DirectionalLight(0xffead7, 2.6)
      sun.position.set(-3, 2, 2.3)
      scene.add(sun)
      let previousTime = 0
      function frame(time) {
        if (document.hidden || time - previousTime < 32) return
        previousTime = time
        moon.rotation.y = 3.9 + time * 0.000024
        renderer.render(scene, camera)
      }
      if (!reduced) renderer.setAnimationLoop(frame)
      cleanup = () => {
        renderer.setAnimationLoop(null)
        texture.dispose(); material.dispose(); geometry.dispose()
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove()
      }
    }
    start().catch(() => {})
    return () => { canceled = true; cleanup() }
  }, [reduced])
  return <div className="moon-render" ref={host} aria-hidden="true" />
}

export default function LunarMission({ onClose, onEnter, ping }) {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')
  const [reduced, setReduced] = useState(false)
  const angle = useRef(0)
  const probe = useRef(null)
  const stage = useRef(null)
  const lockButton = useRef(null)
  const complete = count === beacons.length
  const target = beacons[Math.min(count, beacons.length - 1)]

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    lockButton.current?.focus({ preventScroll: true })
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (complete) return
    let frame
    let previous
    let inRange
    function draw(time) {
      if (previous !== undefined && !document.hidden && !reduced) {
        angle.current = (angle.current + Math.min(time - previous, 50) * 0.073) % 360
      }
      previous = time
      if (reduced) angle.current = target
      probe.current?.setAttribute('transform', 'rotate(' + angle.current + ' 128 128)')
      const aligned = Math.abs(((angle.current - target + 540) % 360) - 180) <= tolerance
      if (aligned !== inRange) {
        stage.current?.classList.toggle('aligned', aligned)
        inRange = aligned
      }
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [target, reduced, complete])

  function lock() {
    if (complete) { onEnter(); return }
    const difference = Math.abs(((angle.current - target + 540) % 360) - 180)
    if (difference > tolerance && !reduced) {
      setMessage('Missed the window. Try the next pass.')
      ping(180)
      return
    }
    ping(530 + count * 150)
    setMessage('Beacon ' + (count + 1) + ' acquired.')
    setCount(count + 1)
  }

  return <Dialog className="mission-dialog" titleId="mission-title" onClose={onClose}>
    <p className="micro accent"><span className="signal-dot" /> FLIGHT SIMULATOR</p>
    <h2 id="mission-title">{complete ? 'Signal acquired.' : 'Orbital uplink.'}</h2>
    <p className="mission-instructions">{complete ? 'All three beacons are online. Your route to the project archive is open.' : reduced ? 'Acquire each beacon to establish the lunar uplink.' : 'Lock the signal as the white probe crosses the orange arc. Connect all three beacons.'}</p>
    <div className={'orbital-stage' + (complete ? ' complete' : '')} ref={stage}>
      <LunarGlobe reduced={reduced} />
      <svg className="orbit-track" viewBox="0 0 256 256" aria-hidden="true">
        <circle cx="128" cy="128" r="122" fill="none" stroke="#76766e" strokeWidth="2.5" strokeDasharray="0.8 9.84" />
        <circle cx="128" cy="128" r={radius} fill="none" stroke="#676962" strokeWidth="1" />
        <circle cx="128" cy="128" r={radius} fill="none" stroke="var(--accent)" strokeWidth="6"
          strokeDasharray={complete ? undefined : (circumference * tolerance / 180) + ' ' + circumference}
          transform={'rotate(' + (target - 90 - tolerance) + ' 128 128)'} />
        {!complete && <g ref={probe}><circle cx="128" cy="17" r="7" fill="#0b0c0b" /><circle cx="128" cy="17" r="4.5" fill="white" /></g>}
      </svg>
    </div>
    <div className="beacon-count micro">{beacons.map((_, index) => <i className={index < count ? 'lit' : ''} key={index} />)} {count} / 3 BEACONS</div>
    <p className="lock-message" role="status">{message || 'Awaiting first signal.'}</p>
    <button ref={lockButton} className="primary" onClick={lock}><Icon name={complete ? 'arrow' : 'target'} />{complete ? 'Explore projects' : 'Lock signal'}</button>
    {!complete && <button className="skip" onClick={onEnter}>Skip to projects <Icon name="arrow" size={14} /></button>}
  </Dialog>
}
