'use client'

import { useRef, useState } from 'react'
import { github } from './projects'
import { Icon } from './Icons'

const email = 'parikshatsingh18@gmail.com'
const endpoint = 'https://formspree.io/f/mrbanknk'

export default function Contact({ isHome = false }) {
  const Title = isHome ? 'h2' : 'h1'
  const inFlight = useRef(false)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function send(event) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget
    const fields = new FormData(form)
    if (!fields.get('name').trim() || !fields.get('message').trim()) {
      setError('Please enter your name and a message.')
      setStatus('error')
      return
    }
    inFlight.current = true
    setStatus('sending')
    setError('')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout(15000),
      })
      if (response.ok) {
        form.reset()
        setStatus('success')
        return
      }
      setError(response.status === 429 ? 'The form is busy. Please wait a moment and try again.' : 'Your message could not be sent. Try again or email me directly.')
      setStatus('error')
    } catch {
      setError('The form did not receive a confirmation. Try again or email me directly.')
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  return (
    <section id="contact" data-photo-section="contact" className="contact content-section" aria-labelledby="contact-heading">
      <div className="contact-copy">
        <Title className="page-title" id="contact-heading">Contact</Title>
        <p>Have a question about my work or an idea for a collaboration?</p>
        <a className="email" href={'mailto:' + email}>{email} <Icon name="upRight" size={18} /></a>
        <div className="socials">
          <a href={github} target="_blank" rel="noreferrer">GitHub <Icon name="upRight" size={13} /></a>
          <a href="https://www.linkedin.com/in/parikshat-singh-5126b7325" target="_blank" rel="noreferrer">LinkedIn <Icon name="upRight" size={13} /></a>
          <a href="https://www.instagram.com/shuttersavvy18/" target="_blank" rel="noreferrer">Photography <Icon name="upRight" size={13} /></a>
        </div>
      </div>
      <form className="contact-form" action={endpoint} method="POST" onSubmit={send} aria-label="Write a message">
        <label>Name<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Message<textarea name="message" rows={5} required maxLength={1200} /></label>
        <input type="hidden" name="_subject" value="New message from Lunarfolio" />
        <div className="contact-submit">
          <button className="primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrow" size={17} />
          </button>
          {status === 'success' && <p className="contact-success" role="status">Thanks. Your message was sent.</p>}
          {status === 'error' && <p className="contact-error" role="alert">{error}</p>}
        </div>
      </form>
    </section>
  )
}
