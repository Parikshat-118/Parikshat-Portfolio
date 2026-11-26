'use client'

import { useState } from 'react'
import { github, projects } from './projects'
import Dialog from './Dialog'
import { Icon } from './Icons'

export default function ProjectArchive() {
  const [selected, setSelected] = useState(null)
  return <section className="archive content-section" id="projects" tabIndex="-1" aria-labelledby="archive-heading">
    <div className="section-head">
      <div><p className="section-kicker"><i /> PROJECT ARCHIVE</p><h2 id="archive-heading">Selected work<span>.</span></h2></div>
      <a className="text-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">All repositories <Icon name="upRight" size={15} /></a>
    </div>
    <div className="project-grid">{projects.map((project, index) =>
      <button className={'project-card' + (index === 0 ? ' featured' : '')} key={project.title} onClick={() => setSelected(project)} aria-label={'View ' + project.title + ' project'}>
        <div className={'project-visual project-' + index}><img src={'/media/' + project.image} loading="lazy" alt={project.alt} /><span className="visual-corner" /></div>
        <div className="project-info">
          <p className="micro category">{index === 0 && <span className="feature-tag">FEATURED</span>}{project.category}</p>
          <h3>{project.title}</h3><p className="summary">{project.summary}</p>
          {index === 0 && <div className="tech-tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>}
          <span className="project-open">View project <Icon name="arrow" size={16} /></span>
        </div>
      </button>)}</div>
    {selected && <Dialog className="project-dialog" titleId="project-title" onClose={() => setSelected(null)}>
      <img className="detail-image" src={'/media/' + selected.image} alt={selected.alt} />
      <div className="detail-copy"><p className="section-kicker"><i /> {selected.category}</p>
        <h2 id="project-title">{selected.title}</h2><p>{selected.detail}</p><p>{selected.note}</p>
        <div className="tech-tags">{selected.tech.map(t => <span key={t}>{t}</span>)}</div>
        <div className="detail-actions"><a className="primary" href={selected.demo} target="_blank" rel="noreferrer">{selected.action}<Icon name="upRight" size={15} /></a>
          <a className="text-link" href={selected.repo} target="_blank" rel="noreferrer">Source code <Icon name="upRight" size={15} /></a></div>
      </div>
    </Dialog>}
  </section>
}
