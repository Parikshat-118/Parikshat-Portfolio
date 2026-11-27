'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import {Icon,OrbitMark} from './Icons'
import Entry from './Entry'
import Guide from './Guide'
import SpaceFact from './SpaceFact'
import Footer from './Footer'
import Cursor from './Cursor'
const nav=[['Home','/'],['Projects','/projects/'],['About','/about/'],['Résumé','/resume/'],['Contact','/contact/']]
export default function Shell({children}){
 const path=usePathname()?.replace(/\/$/,'')||'/'
 const index=Math.max(0,nav.findIndex(([,href])=>(href.replace(/\/$/,'')||'/')===path))
 const [entry,setEntry]=useState(false),[guide,setGuide]=useState(false),[menu,setMenu]=useState(false)
 useEffect(()=>{
   try{if(!sessionStorage.getItem('lunar-entered'))setEntry(true)}catch{setEntry(true)}
   let audio
   function click(e){
     if(!e.isTrusted||!e.target.closest?.('button:not(:disabled),a[href],summary'))return
     try{
       audio??=new (window.AudioContext||window.webkitAudioContext)()
       if(audio.state==='suspended')audio.resume().catch(()=>{})
       const tone=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
       tone.frequency.setValueAtTime(660,now);tone.frequency.exponentialRampToValueAtTime(420,now+.065)
       gain.gain.setValueAtTime(.035,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.07)
       tone.connect(gain).connect(audio.destination);tone.start();tone.stop(now+.075);tone.onended=()=>{tone.disconnect();gain.disconnect()}
     }catch{}
   }
   document.addEventListener('click',click,true)
   return()=>{document.removeEventListener('click',click,true);audio?.close().catch(()=>{})}
 },[])
 function enter(){try{sessionStorage.setItem('lunar-entered','1')}catch{}setEntry(false)}
 return <><a className="skip-link" href="#main-content">Skip to content</a><header className="topbar" id="top"><a className="brand" href="/"><OrbitMark/><span>LUNARFOLIO</span></a>
 <nav className={'main-nav'+(menu?' open':'')} aria-label="Main navigation" id="main-nav" onKeyDown={e=>{if(e.key==='Escape')setMenu(false)}}>{nav.map(([name,href],i)=><a key={href} href={href} aria-current={index===i?'page':undefined}>{name}</a>)}</nav>
 <div className="header-controls"><button className="guide-open" onClick={()=>setGuide(true)}><OrbitMark size={18}/> Ask Orbit</button><button className="square menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-controls="main-nav" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button></div></header>
 <main id="main-content">{children}</main><SpaceFact pageIndex={index}/><Footer/><Cursor/>
 {entry&&<Entry leave={enter}/>} {guide&&<Guide close={()=>setGuide(false)}/>}</>
}
