'use client'

import { useEffect, useState } from 'react'
import { Icon } from './Icons'
import {scenes,selectScene} from './scenes'
export default function FlightDeck() {
  const [scene, setScene] = useState(0)
  useEffect(() => { setScene(Number(document.documentElement.dataset.scene) || 0) }, [])
  const current = scenes[scene]
  const number = '0' + (scene + 1)
  function changeScene(next) {
    const index = (next + scenes.length) % scenes.length
    selectScene(index)
    setScene(index)
  }
  return <>
    <section className="hero" id="home" aria-label="Introduction">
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
        <div className="scene-ident"><span className="reticle" aria-hidden="true">⌖</span><div><span className="micro rail-label">FIELD OF VIEW</span><strong aria-live="polite">{current.name}</strong></div></div>
        <a className="scroll-cue micro" href="#projects"><span /> SCROLL TO EXPLORE <Icon name="down" size={13} /></a>
        <div className="slides"><span className="micro frame-count">{number}<b> / {String(scenes.length).padStart(2, '0')}</b></span><button className="square" aria-label="Previous photograph" onClick={() => changeScene(scene - 1)}><Icon name="left" size={16} /></button><button className="square" aria-label="Next photograph" onClick={() => changeScene(scene + 1)}><Icon name="right" size={16} /></button></div>
      </div>
    </section>
  </>
}
