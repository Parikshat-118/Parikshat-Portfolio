import Link from 'next/link'
import paper from '../data/research.json'
import { Icon } from './Icons'

export default function Research({ isHome = false }) {
  const Title = isHome ? 'h2' : 'h1'
  return (
    <section className="content-section inner-page research-section" id="research" data-photo-section="research" aria-labelledby="research-heading">
      <div className="section-head">
        <Title className="page-title" id="research-heading">Research</Title>
        {isHome && <Link className="text-link" href="/research/">Research page <Icon name="upRight" size={16} /></Link>}
      </div>
      <article id="publication" className="paper-card">
        <p className="micro accent">Published · {paper.date}</p>
        <h3>{paper.title}</h3>
        <p>{paper.authors}</p>
        <p>{paper.journal} · {paper.issue}</p>
        <p className="paper-doi">DOI {paper.doi}</p>
        <a href={paper.url} target="_blank" rel="noreferrer" className="secondary">View on ResearchGate <Icon name="upRight" size={16} /></a>
      </article>
      <div className="submission-note"><h3>Submitted manuscripts</h3><p>{paper.submissions}</p></div>
    </section>
  )
}
