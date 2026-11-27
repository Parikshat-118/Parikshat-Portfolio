'use client'

import { github } from './projects'
import { Icon } from './Icons'

const email = 'parikshatsingh18@gmail.com'

function compose(event) {
  event.preventDefault()
  const fields = new FormData(event.currentTarget)
  const name = fields.get('name').trim()
  const replyEmail = fields.get('email').trim()
  const message = fields.get('message').trim()
  const body = message + '\r\n\r\nFrom: ' + name + '\r\nReply to: ' + replyEmail
  window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Lunarfolio message from ' + name) + '&body=' + encodeURIComponent(body)
}

export default function Contact({ isHome = false }) {
  const Title = isHome ? 'h2' : 'h1'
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
      <form className="contact-form" onSubmit={compose} aria-label="Write a message">
        <label>Name<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Message<textarea name="message" rows={5} required maxLength={1200} /></label>
        <div className="contact-submit"><button className="primary" type="submit">Open email draft <Icon name="arrow" size={17} /></button><small>Your email app opens with your message ready to send.</small></div>
      </form>
    </section>
  )
}
