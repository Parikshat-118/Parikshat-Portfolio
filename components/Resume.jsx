import Link from 'next/link'
import resume from '../data/resume.json'
import { Icon } from './Icons'

export default function Resume({ isHome = false }) {
  const Title = isHome ? 'h2' : 'h1'
  const sections = resume.sections.filter(section => isHome ? section.title === 'Professional Summary' : section.title !== 'Contact')
  return (
    <section id="resume" data-photo-section="resume" aria-labelledby="resume-heading" className="content-section inner-page resume-sheet">
      <Title id="resume-heading" className="page-title">Resume</Title>
      <p className="lead">{resume.tagline}</p>
      <div className="resume-actions">
        {isHome && <Link className="primary" href="/resume/">View full resume <Icon name="arrow" size={17} /></Link>}
        <a className={isHome ? 'secondary' : 'primary'} download href="/Parikshat-Singh-Resume.docx">Download DOCX <Icon name="down" size={17} /></a>
      </div>
      {sections.map(section => (
        <div className="resume-block" key={section.title}>
          <h3>{section.title}</h3>
          <div>{section.lines.map((line, index) => <p key={index}>{line}</p>)}</div>
        </div>
      ))}
      {!isHome && <Link className="text-link" href="/research/">Research and publications <Icon name="arrow" size={16} /></Link>}
    </section>
  )
}
