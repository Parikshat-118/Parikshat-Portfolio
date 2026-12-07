'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon, OrbitMark, Saucer } from './Icons'
import AmbientMusic from './AmbientMusic'
import Entry from './Entry'
import Guide from './Guide'
import Sky from './Sky'
import SpaceFact from './SpaceFact'
import Footer from './Footer'
import Cursor from './Cursor'

const homeHref = '/#top'
const nav = [
  ['Home', homeHref], ['Projects', '/projects/'], ['About', '/about/'],
  ['Research', '/research/'], ['Resume', '/resume/'], ['Contact', '/contact/'],
]

export default function Shell({ children }) {
  const page = usePathname()?.split('/')[1] || ''
  const currentHref = page ? '/' + page + '/' : homeHref
  const index = nav.findIndex(([, href]) => href === currentHref)
  const HomeLink = page ? Link : 'a'
  const topHref = page ? homeHref : '#top'
  const [entry, setEntry] = useState(false)
  const [guide, setGuide] = useState(false)
  const [menu, setMenu] = useState(false)
  const launcher = useRef(null)

  useEffect(() => {
    setEntry(performance.now() < (window.lunarIntroUntil || 0))

    let audio
    function click(event) {
      if (!event.isTrusted) return
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      try {
        audio ??= new AudioContext()
        if (audio.state === 'suspended') audio.resume().catch(() => {})
        const tone = audio.createOscillator()
        const gain = audio.createGain()
        const now = audio.currentTime
        tone.frequency.setValueAtTime(710, now)
        tone.frequency.exponentialRampToValueAtTime(390, now + 0.062)
        gain.gain.setValueAtTime(0.034, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08)
        tone.connect(gain).connect(audio.destination)
        tone.start()
        tone.stop(now + 0.084)
        tone.onended = () => { tone.disconnect(); gain.disconnect() }
      } catch {
        // Some browsers disable audio for the document.
      }
    }

    document.addEventListener('click', click, true)
    return () => {
      document.removeEventListener('click', click, true)
      audio?.close().catch(() => {})
    }
  }, [])

  const finishEntry = useCallback(() => setEntry(false), [])
  const closeGuide = useCallback(() => {
    setGuide(false)
    launcher.current?.focus({ preventScroll: true })
  }, [])

  return <>
    <Sky page={page} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <HomeLink className="brand" href={topHref} onClick={() => setMenu(false)}><OrbitMark /><span>LUNARFOLIO</span></HomeLink>
      <nav className={'main-nav' + (menu ? ' open' : '')} aria-label="Main navigation" id="main-nav" onKeyDown={event => { if (event.key === 'Escape') setMenu(false) }}>
        {nav.map(([name, href], i) => {
          const NavLink = href === homeHref ? HomeLink : Link
          return <NavLink key={href} href={href === homeHref ? topHref : href} aria-current={index === i ? 'page' : undefined}
            onClick={() => setMenu(false)}>{name}</NavLink>
        })}
      </nav>
      <div className="header-controls">
        <AmbientMusic />
        <button className="square menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="main-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
    <main id="main-content">{children}</main>
    <SpaceFact pageIndex={Math.max(index, 0)} />
    <Footer />
    <Cursor />
    <button ref={launcher} className="guide-launcher" type="button" aria-expanded={guide} aria-controls={guide ? 'orbit-chat' : undefined}
      aria-label={guide ? 'Close Orbit chat' : 'Ask Orbit'} onClick={() => guide ? closeGuide() : setGuide(true)}>
      {guide ? <Icon name="close" size={22} /> : <Saucer size={24} />}<span>{guide ? 'Close chat' : 'Ask Orbit'}</span>
    </button>
    {guide && <Guide close={closeGuide} />}
    {entry && <Entry leave={finishEntry} />}
  </>
}
