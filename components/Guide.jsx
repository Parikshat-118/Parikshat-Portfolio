'use client'
import {useState,useEffect,useRef} from 'react'
import Dialog from './Dialog'
import {Icon} from './Icons'
const starter={role:'assistant',content:'Where would you like to explore? Ask me about a project, experience, or coding stats.'}
export default function Guide({close}){
 const [history,setHistory]=useState([starter]),[draft,setDraft]=useState(''),[busy,setBusy]=useState(false)
 const end=useRef(null),controller=useRef(null)
 useEffect(()=>{try{const stored=JSON.parse(sessionStorage.getItem('lunar-chat')||'null');if(Array.isArray(stored)&&stored.length)setHistory(stored)}catch{};return()=>controller.current?.abort()},[])
 useEffect(()=>{end.current?.scrollIntoView({block:'nearest'})},[history,busy])
 async function send(value){
   const question=value.trim();if(!question||controller.current)return
   const next=[...history,{role:'user',content:question}]
   const pending=new AbortController();controller.current=pending;setHistory(next);setDraft('');setBusy(true)
   try{
     const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next.slice(-8).map(({role,content})=>({role,content:content.slice(0,2000)}))}),signal:pending.signal})
     if(!response.ok)throw Error()
     const reply=await response.json()
     const finished=[...next,{role:'assistant',content:reply.text,links:reply.links,notice:reply.notice}].slice(-20);setHistory(finished)
     try{sessionStorage.setItem('lunar-chat',JSON.stringify(finished))}catch{}
     if(['/','/projects/','/resume/','/contact/','/about/'].includes(reply.navigate))location.assign(reply.navigate)
   }catch{if(!pending.signal.aborted)setHistory([...next,{role:'assistant',content:'The guide could not connect. Please try again.'}])}
   finally{controller.current=null;if(!pending.signal.aborted)setBusy(false)}
 }
 return <Dialog className="guide-dialog" titleId="guide-heading" onClose={close}><p className="section-kicker"><i/> LUNARFOLIO</p><h2 id="guide-heading">Orbit guide<span>.</span></h2>
 <div className="chat-log" role="log" aria-live="polite">{history.map((m,i)=><div key={i} className={'bubble '+m.role}><small>{m.role==='user'?'YOU':'ORBIT'}</small><p>{m.content}</p>{m.notice&&<small>{m.notice}</small>}{m.links?.map(l=><a key={l.href} href={l.href}>{l.label} ↗</a>)}</div>)}{busy&&<p role="status">Looking that up…</p>}<div ref={end}/></div>
 <div className="prompts">{['What is SHRUTI?','Coding stats','Open résumé'].map(q=><button key={q} disabled={busy} onClick={()=>send(q)}>{q}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();send(draft)}}><input aria-label="Message the guide" maxLength={1200} placeholder="Ask about my work…" value={draft} onChange={e=>setDraft(e.target.value)}/><button className="primary" disabled={busy||!draft.trim()} aria-label="Send question"><Icon name="arrow"/></button></form></Dialog>
}
