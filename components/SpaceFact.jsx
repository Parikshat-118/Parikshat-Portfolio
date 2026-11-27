'use client'
import {useEffect,useState} from 'react'
import {Icon} from './Icons'
const facts=[
 ['Moon','The Moon turns once on its axis in the time it takes to orbit Earth. That is why the same side faces us.','moon'],
 ['Venus','Venus takes about 243 Earth days to rotate once, longer than its 225-day trip around the Sun.','venus'],
 ['Mercury','From sunrise to sunrise, a day on Mercury lasts about 176 Earth days. Its year lasts just 88.','mercury'],
 ['Saturn','Saturn’s average density is lower than that of water. It is the only planet in our solar system with that distinction.','saturn'],
 ['Moon','Footprints on the Moon can persist for millions of years. There is no wind or rain to wash them away.','moon'],
 ['Venus','On Venus, the Sun rises in the west and sets in the east. The planet rotates in the opposite direction to Earth.','venus']
]
export default function SpaceFact({pageIndex}){
  const [index,setIndex]=useState(pageIndex)
  useEffect(()=>{setIndex((Math.floor(Date.now()/86400000)+pageIndex)%facts.length)},[pageIndex])
  const [body,detail,slug]=facts[index%facts.length]
  return <aside className="space-fact"><div><p className="section-kicker"><i/> FIELD NOTE / {body}</p><p className="fact-copy" aria-live="polite">{detail}</p><a href={'https://science.nasa.gov/'+slug+'/facts/'} target="_blank" rel="noreferrer">Source · NASA ↗</a></div><button className="square" aria-label="Next space fact" onClick={()=>setIndex((index+1)%facts.length)}><Icon name="right"/></button></aside>
}
