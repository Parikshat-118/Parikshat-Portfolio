import FlightDeck from '../components/FlightDeck'
import ProjectArchive from '../components/ProjectArchive'
import { Icon, OrbitMark } from '../components/Icons'
import { github } from '../components/projects'

export default function Page() {
  return <>
    <main>
      <FlightDeck />
      <ProjectArchive />
      <section id="about" className="about content-section" aria-labelledby="about-heading">
        <figure className="portrait"><img loading="lazy" src="/media/parikshat.webp" alt="Parikshat outdoors with the mountains behind him" /><figcaption className="micro">P. SINGH <span> / </span> FIELD PORTRAIT</figcaption></figure>
        <div className="about-copy">
          <p className="section-kicker"><i /> CREW PROFILE</p>
          <h2 id="about-heading">Back on Earth<span>.</span></h2>
          <p>I’m Parikshat, a computer science student at Bharati Vidyapeeth’s College of Engineering in New Delhi. I like projects where I can take something apart to understand it, then build a way for someone else to explore it.</p>
          <p>That’s taken me from digital-electronics study tools to signal processing and co-op games. Away from the keyboard, I shoot landscapes, edit video, and play volleyball.</p>
          <div className="crew-details"><div><span className="micro">BASED IN</span><strong>New Delhi, India</strong></div><div><span className="micro">STUDYING</span><strong>B.Tech, Computer Science</strong></div></div>
          <a className="secondary" href="/Parikshat-Singh-Resume.pdf" target="_blank" rel="noreferrer"><Icon name="file" size={16} /> Read my résumé <Icon name="upRight" size={14} /></a>
        </div>
      </section>
      <section id="contact" className="contact content-section" aria-labelledby="contact-heading">
        <div className="contact-orbit" aria-hidden="true"><OrbitMark size={315} /></div>
        <p className="section-kicker"><i /> CONTACT</p>
        <h2 id="contact-heading">Make contact<span>.</span></h2>
        <a className="email" href="mailto:parikshatsingh18@gmail.com">parikshatsingh18@gmail.com <Icon name="upRight" size={22} /></a>
        <div className="socials"><a href={github} target="_blank" rel="noreferrer">GitHub <Icon name="upRight" size={13} /></a><a href="https://www.linkedin.com/in/parikshat-singh-5126b7325" target="_blank" rel="noreferrer">LinkedIn <Icon name="upRight" size={13} /></a><a href="https://www.instagram.com/shuttersavvy18/" target="_blank" rel="noreferrer">Photography <Icon name="upRight" size={13} /></a></div>
      </section>
    </main>
    <footer>
      <span className="micro">© 2026 PARIKSHAT SINGH</span>
      <details className="credits"><summary>Image credits</summary><p>
        Lunar landing artwork generated for this portfolio. <a href="https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/">Earthrise</a> by NASA/Bill Anders.
        {' '}<a href="https://images.nasa.gov/details/as17-140-21494">Apollo 17 rover</a> by NASA/JSC.
        {' '}Moon texture from the <a href="https://svs.gsfc.nasa.gov/4720/">NASA CGI Moon Kit</a>.
        {' '}Project screenshots from Parikshat’s repositories and demos.
      </p></details>
      <a className="top-link" href="#home">Back to top <Icon name="upRight" size={14} /></a>
    </footer>
  </>
}
