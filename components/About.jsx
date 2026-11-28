import Link from 'next/link'
import { Icon } from './Icons'

export default function About({ isHome = false }) {
  const Title = isHome ? 'h2' : 'h1'
  return (
    <section id="about" data-photo-section="about" className="about content-section" aria-labelledby="about-heading">
      <figure className="portrait">
        <img loading="lazy" src="/media/parikshat.webp" alt="Parikshat outdoors with the mountains behind him" />
      </figure>
      <div className="about-copy">
        <Title className="page-title" id="about-heading">About</Title>
        <p>I’m Parikshat, a third-year computer science student in semester 5 at Bharati Vidyapeeth’s College of Engineering in New Delhi. I like projects where I can take something apart to understand it, then build a way for someone else to explore it.</p>
        <p>That’s taken me from digital-electronics study tools to signal processing and co-op games. Away from the keyboard, I shoot landscapes, edit video, and play volleyball.</p>
        <div className="crew-details">
          <div><span className="micro">BASED IN</span><strong>New Delhi, India</strong></div>
          <div><span className="micro">STUDYING</span><strong>B.Tech, Computer Science</strong></div>
        </div>
        <Link className="secondary" href={isHome ? '/about/' : '/resume/'}>
          {isHome ? 'More about me' : 'View resume'} <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  )
}
