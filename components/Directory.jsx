'use client'
import {useState} from 'react'
import catalog from '../data/catalog.json'
import {Icon} from './Icons'
export default function Directory(){
 const [query,setQuery]=useState('')
 const matches=catalog.repositories.filter(r=>(r.name+' '+r.description+' '+r.language).toLowerCase().includes(query.trim().toLowerCase()))
 return <section className="content-section inner-page directory"><p className="section-kicker"><i/> GITHUB ARCHIVE</p><h1 className="page-title">Projects<span>.</span></h1><div className="directory-tools"><p>{catalog.repositories.length} public repositories · Links checked {catalog.checkedAt.slice(0,10)}</p><input type="search" aria-label="Search projects" placeholder="Search projects or technologies" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 {matches.length===0&&<p role="status">No projects match “{query}”.</p>}
 {matches.map(r=><article className="repo-row" key={r.name} id={r.name.toLowerCase()}><div><p className="micro accent">{r.language||'Repository'}</p><h2>{r.name}</h2><p>{r.description}</p></div><div className="repo-links"><a href={r.repo} target="_blank" rel="noreferrer">GitHub <Icon name="upRight" size={13}/></a>{r.demo&&<a href={r.demo} target="_blank" rel="noreferrer">Live site <Icon name="upRight" size={13}/></a>}</div></article>)}</section>
}
