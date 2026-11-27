'use client'

import { useRef, useState } from 'react'
import { Icon } from './Icons'
const scenes = [
  { name: 'Lunar surface', image: 'arrival.webp', kind: 'Surface EVA' },
  { name: 'Earthrise', image: 'orbit.webp', kind: 'Lunar orbit' },
  { name: 'Rover traverse', image: 'traverse.webp', kind: 'Surface traverse' },
]
export default function FlightDeck() {
  const [scene, setScene] = useState(0)
  const hero = useRef(null)
  const current = scenes[scene]
  const number = '0' + (scene + 1)
  function changeScene(next) { setScene((next + scenes.length) % scenes.length) }
  function parallax(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    hero.current.style.setProperty('--pan-x', ((event.clientX - rect.left) / rect.width - 0.5) * 9 + 'px')
    hero.current.style.setProperty('--pan-y', ((event.clientY - rect.top) / rect.height - 0.5) * 6 + 'px')
  }

  return <>
    <section className="hero" id="home" ref={hero} onPointerMove={parallax} aria-label="Introduction">
      <div className="scenery" aria-hidden="true">{scenes.map((item, index) => <div className={'scene scene-' + index + (scene === index ? ' current' : '')} key={item.name} style={{ backgroundImage: 'url(/media/' + item.image + ')' }} />)}</div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="overline"><span className="signal-dot" /> NEW DELHI, INDIA <span className="separator">/</span> <span className="edition">2026</span></p>
        <h1>PARIKSHAT<br />SINGH<span>.</span></h1>
        <p className="intro">I build intelligent software and interactive worlds.<br className="desktop-break" /> AI, full-stack development, and a fascination with space.</p>
        <div className="hero-actions">
          <a className="primary" href="#projects">Explore selected work <Icon name="down" size={16} /></a>
          <a className="secondary" href="/resume/">Read résumé <Icon name="upRight" size={16} /></a>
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
  </>
}
