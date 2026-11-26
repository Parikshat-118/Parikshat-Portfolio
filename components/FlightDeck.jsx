'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { Icon, OrbitMark } from './Icons'
import useAmbience from './useAmbience'

const LunarMission = dynamic(() => import('./LunarMission'), { ssr: false })
const scenes = [
  { name: 'Lunar surface', image: 'arrival.webp', kind: 'Surface EVA' },
  { name: 'Earthrise', image: 'orbit.webp', kind: 'Lunar orbit' },
  { name: 'Rover traverse', image: 'traverse.webp', kind: 'Surface traverse' },
]
const navigation = [['Home', 'home'], ['Projects', 'projects'], ['About', 'about'], ['Contact', 'contact']]

function Cursor() {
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

export default function FlightDeck() {
  const [scene, setScene] = useState(0)
  const [menu, setMenu] = useState(false)
  const [mission, setMission] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const hero = useRef(null)
  const { enabled, toggle, ping } = useAmbience()
  const current = scenes[scene]
  const number = '0' + (scene + 1)

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-12% 0px -45% 0px' })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!menu) return
    const close = event => { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])

  function changeScene(next) { setScene((next + scenes.length) % scenes.length); ping(390) }
  function enterProjects() {
    setMission(false)
    requestAnimationFrame(() => {
      location.hash = 'projects'
      const target = document.getElementById('projects')
      target.focus({ preventScroll: true }); target.scrollIntoView()
    })
  }
  function parallax(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    hero.current.style.setProperty('--pan-x', ((event.clientX - rect.left) / rect.width - 0.5) * 9 + 'px')
    hero.current.style.setProperty('--pan-y', ((event.clientY - rect.top) / rect.height - 0.5) * 6 + 'px')
  }

  return <>
    <a className="skip-link" href="#projects">Skip to projects</a>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Lunarfolio home" onClick={() => setMenu(false)}><OrbitMark /><span>LUNARFOLIO</span></a>
      <nav className={menu ? 'main-nav open' : 'main-nav'} id="main-nav" aria-label="Main navigation">
        {navigation.map(([label, id]) => <a href={'#' + id} key={id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => { setMenu(false); setActiveSection(id) }}>{label}</a>)}
      </nav>
      <div className="header-controls">
        <button className={'audio-switch' + (enabled ? ' playing' : '')} onClick={toggle} aria-pressed={enabled} aria-label={enabled ? 'Mute ambient audio' : 'Enable ambient audio'}><span className="waveform" aria-hidden="true">{[6, 13, 19, 10, 16, 7].map((h,i) => <i key={i} style={{ height:h, animationDelay:i * 0.12 + 's' }} />)}</span><span>SOUND {enabled ? 'ON' : 'OFF'}</span></button>
        <button className="square menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </header>
    <section className="hero" id="home" ref={hero} onPointerMove={parallax} aria-label="Introduction">
      <div className="scenery" aria-hidden="true">{scenes.map((item, index) => <div className={'scene scene-' + index + (scene === index ? ' current' : '')} key={item.name} style={{ backgroundImage: 'url(/media/' + item.image + ')' }} />)}</div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="overline"><span className="signal-dot" /> PERSONAL PORTFOLIO <span className="separator">/</span> <span className="edition">2026</span></p>
        <h1>PARIKSHAT<br />SINGH<span>.</span></h1>
        <p className="intro">I build intelligent software and interactive worlds.<br className="desktop-break" /> AI, full-stack development, and a fascination with space.</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => { ping(560); setMission(true) }}><Icon name="play" size={15} />Enter mission</button>
          <a className="secondary" href="#projects">View projects <Icon name="diagonal" size={17} /></a>
        </div>
      </div>
      <div className="viewfinder" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="scene-caption micro" aria-hidden="true"><span />FIG. {number} &nbsp;/&nbsp; {current.kind.toUpperCase()}</div>
      <div className="flight-rail">
        <div className="scene-ident"><span className="reticle" aria-hidden="true">⌖</span><div><span className="micro rail-label">ENVIRONMENT</span><strong aria-live="polite">{current.name}</strong></div></div>
        <a className="scroll-cue micro" href="#projects"><span /> SCROLL TO EXPLORE <Icon name="down" size={13} /></a>
        <div className="slides"><span className="micro frame-count">{number}<b> / 03</b></span><button className="square" aria-label="Previous lunar scene" onClick={() => changeScene(scene - 1)}><Icon name="left" size={16} /></button><button className="square" aria-label="Next lunar scene" onClick={() => changeScene(scene + 1)}><Icon name="right" size={16} /></button></div>
      </div>
    </section>
    <Cursor />
    {mission && <LunarMission onClose={() => setMission(false)} onEnter={enterProjects} ping={ping} />}
  </>
}
