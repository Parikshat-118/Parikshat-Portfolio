'use client'
import {useState,useEffect,useRef} from 'react'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {Saucer} from './Icons'
import {Icon} from './Icons'
const starter={role:'assistant',content:'Where would you like to explore? Ask me about a project, experience, or coding stats.'}
export default function Guide({close}){
 const [history,setHistory]=useState([starter]),[draft,setDraft]=useState(''),[busy,setBusy]=useState(false)
 const log=useRef(null),input=useRef(null),controller=useRef(null)
 const router=useRouter()
 useEffect(()=>{try{const stored=JSON.parse(sessionStorage.getItem('lunar-chat')||'null');if(Array.isArray(stored)&&stored.length)setHistory(stored)}catch{};return()=>controller.current?.abort()},[])
 useEffect(()=>{
   if(matchMedia('(pointer: fine)').matches)input.current?.focus({preventScroll:true})
   else document.getElementById('orbit-chat')?.focus({preventScroll:true})
   function escape(event){if(event.key==='Escape'&&!event.defaultPrevented)close()}
   window.addEventListener('keydown',escape)
   return ()=>window.removeEventListener('keydown',escape)
 },[close])
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[history,busy])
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
     if(['/','/projects/','/resume/','/contact/','/about/','/research/'].includes(reply.navigate)){close();router.push(reply.navigate)}
   }catch{if(!pending.signal.aborted)setHistory([...next,{role:'assistant',content:'The guide could not connect. Please try again.'}])}
   finally{controller.current=null;if(!pending.signal.aborted)setBusy(false)}
 }
 return <section id="orbit-chat" className="guide-dialog" tabIndex={-1} role="dialog" aria-labelledby="guide-heading">
 <header className="chat-header"><Saucer size={27}/><h2 id="guide-heading">Orbit</h2><button className="square chat-close" type="button" aria-label="Close chat" onClick={close}><Icon name="close"/></button></header>
 <div className="chat-log" role="log" aria-live="polite" ref={log}>{history.map((message,index)=><div key={index} className={'bubble '+message.role}>
   <small>{message.role==='user'?'YOU':'ORBIT'}</small><p>{message.content}</p>{message.notice&&<small>{message.notice}</small>}
   {message.links?.map(link=>link.href.startsWith('/')?<Link key={link.href} href={link.href} onClick={close}>{link.label} ↗</Link>:<a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
 </div>)}{busy&&<p role="status">Looking that up…</p>}</div>
 <div className="prompts">{['What is SHRUTI?','Publications','Open resume'].map(question=><button key={question} disabled={busy} onClick={()=>send(question)}>{question}</button>)}</div>
 <form onSubmit={event=>{event.preventDefault();send(draft)}}>
   <input ref={input} aria-label="Message the guide" maxLength={1200} placeholder="Ask about my work…" value={draft} onChange={event=>setDraft(event.target.value)}/>
   <button className="primary" disabled={busy||!draft.trim()} aria-label="Send question"><Icon name="arrow"/></button>
 </form></section>
}
