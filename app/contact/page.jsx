import {Icon, OrbitMark} from '../../components/Icons'
import {github} from '../../components/projects'
export const metadata = { title: 'Contact — Parikshat Singh' }
export default function Page(){ return (      <section id="contact" className="contact content-section" aria-labelledby="contact-heading">
        <div className="contact-orbit" aria-hidden="true"><OrbitMark size={315} /></div>
        <p className="section-kicker"><i /> CONTACT</p>
        <h1 className="page-title" id="contact-heading">Make contact<span>.</span></h1>
        <a className="email" href="mailto:parikshatsingh18@gmail.com">parikshatsingh18@gmail.com <Icon name="upRight" size={22} /></a>
        <div className="socials"><a href={github} target="_blank" rel="noreferrer">GitHub <Icon name="upRight" size={13} /></a><a href="https://www.linkedin.com/in/parikshat-singh-5126b7325" target="_blank" rel="noreferrer">LinkedIn <Icon name="upRight" size={13} /></a><a href="https://www.instagram.com/shuttersavvy18/" target="_blank" rel="noreferrer">Photography <Icon name="upRight" size={13} /></a></div>
      </section>) }
