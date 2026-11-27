import {Icon, OrbitMark} from '../../components/Icons'
import {github} from '../../components/projects'
export const metadata = { title: 'About — Parikshat Singh' }
export default function Page(){ return (      <section id="about" className="about content-section" aria-labelledby="about-heading">
        <figure className="portrait"><img loading="lazy" src="/media/parikshat.webp" alt="Parikshat outdoors with the mountains behind him" /><figcaption className="micro">P. SINGH <span> / </span> FIELD PORTRAIT</figcaption></figure>
        <div className="about-copy">
          <p className="section-kicker"><i /> CREW PROFILE</p>
          <h1 className="page-title" id="about-heading">Back on Earth<span>.</span></h1>
          <p>I’m Parikshat, a computer science student at Bharati Vidyapeeth’s College of Engineering in New Delhi. I like projects where I can take something apart to understand it, then build a way for someone else to explore it.</p>
          <p>That’s taken me from digital-electronics study tools to signal processing and co-op games. Away from the keyboard, I shoot landscapes, edit video, and play volleyball.</p>
          <div className="crew-details"><div><span className="micro">BASED IN</span><strong>New Delhi, India</strong></div><div><span className="micro">STUDYING</span><strong>B.Tech, Computer Science</strong></div></div>
          <a className="secondary" href="/resume/"><Icon name="file" size={16} /> Read my résumé <Icon name="upRight" size={14} /></a>
        </div>
      </section>) }
