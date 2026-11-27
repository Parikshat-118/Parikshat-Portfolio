import Link from 'next/link'
import { Icon } from './Icons'

export default function FlightDeck() {
  return (
    <section className="hero" id="home" aria-label="Introduction" data-photo-section="">
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="overline"><span className="signal-dot" /> NEW DELHI, INDIA</p>
        <h1>PARIKSHAT<br />SINGH<span>.</span></h1>
        <p className="intro">I build intelligent software and interactive worlds.<br className="desktop-break" /> AI, full-stack development, and a fascination with space.</p>
        <div className="hero-actions">
          <a className="primary" href="#projects">Explore projects <Icon name="down" size={16} /></a>
          <Link className="secondary" href="/resume/">View resume <Icon name="upRight" size={16} /></Link>
        </div>
      </div>
      <a className="hero-scroll micro" href="#projects">SCROLL TO EXPLORE <Icon name="down" size={15} /></a>
    </section>
  )
}
