import resume from '../../data/resume.json'
import {Icon} from '../../components/Icons'
export const metadata={title:'Résumé — Parikshat Singh'}
export default function Resume(){return <article className="content-section inner-page resume-sheet"><p className="section-kicker"><i/> CREW DOSSIER</p><h1 className="page-title">Résumé<span>.</span></h1><p className="lead">{resume.tagline}</p><a className="primary" download href="/Parikshat-Singh-Resume.docx">Download original DOCX <Icon name="down" size={16}/></a>
 {resume.sections.filter(s=>s.title!=='Contact').map(s=><section className="resume-block" key={s.title}><h2>{s.title}</h2><div>{s.lines.map((line,i)=><p key={i}>{line}</p>)}</div></section>)}<a className="text-link" href="/contact/">Contact Parikshat →</a></article>}
