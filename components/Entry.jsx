'use client'
import {useEffect,useRef,useState} from 'react'
import {Icon,OrbitMark} from './Icons'

function Globe({onReady}) {
  const host=useRef(null)
  const rotation=useRef({x:.13,y:3.4})
  const drag=useRef(null)
  function rotate(dx,dy){
    rotation.current.y+=dx*.009
    rotation.current.x=Math.max(-1.2,Math.min(1.2,rotation.current.x+dy*.009))
    host.current.style.backgroundPosition=(rotation.current.y*25)+'% center'
  }
  useEffect(()=>{
    let closed=false, dispose=()=>{}
    const node=host.current
    const fallback=()=>{if(!closed)onReady()}
    async function render(){
      const T=await import('three')
      if(closed)return
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
      const scene=new T.Scene(), camera=new T.PerspectiveCamera(30,1,.1,20)
      camera.position.z=4
      const geometry=new T.SphereGeometry(1,96,64)
      const material=new T.MeshStandardMaterial({roughness:1})
      const globe=new T.Mesh(geometry,material)
      const light=new T.DirectionalLight(0xffecdc,2.8)
      light.position.set(-2,1.5,1.8)
      scene.add(globe,light,new T.AmbientLight(0x9aacc8,.32))
      const resize=new ResizeObserver(()=>{
        const size=node.clientWidth
        renderer.setSize(size,size,false)
      })
      resize.observe(node)
      const motion=matchMedia('(prefers-reduced-motion: reduce)')
      let then=0
      const texture=new T.TextureLoader().load('/media/moon-map.jpg',()=>{
        if(closed)return
        texture.colorSpace=T.SRGBColorSpace;material.map=texture;material.needsUpdate=true
        node.appendChild(renderer.domElement);node.classList.add('rendered');onReady()
        renderer.setAnimationLoop(now=>{
          if(document.hidden||now-then<31)return
          if(!motion.matches&&!drag.current)rotation.current.y+=Math.min(now-then,50)*.000055
          then=now;globe.rotation.set(rotation.current.x,rotation.current.y,-.1);renderer.render(scene,camera)
        })
      },undefined,fallback)
      dispose=()=>{resize.disconnect();renderer.setAnimationLoop(null);texture.dispose();material.dispose();geometry.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
    }
    render().catch(fallback)
    return ()=>{closed=true;dispose()}
  },[onReady])
  return <div ref={host} className="entry-globe" tabIndex={0} role="group" aria-label="Rotate the Moon by dragging or using arrow keys"
    onPointerDown={e=>{drag.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{if(drag.current){rotate(e.clientX-drag.current[0],e.clientY-drag.current[1]);drag.current=[e.clientX,e.clientY]}}}
    onLostPointerCapture={()=>{drag.current=null}} onKeyDown={e=>{const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(step){e.preventDefault();rotate(...step)}}}/>
}
export default function Entry({leave}){
  const ref=useRef(null)
  const [ready,setReady]=useState(false)
  const readyCallback=useRef(()=>setReady(true))
  useEffect(()=>{
    const node=ref.current;node.showModal();delete document.documentElement.dataset.entryLoading
    const previous=document.body.style.overflow;document.body.style.overflow='hidden'
    return ()=>{document.body.style.overflow=previous;node.close()}
  },[])
  return <dialog ref={ref} className="entry" aria-labelledby="welcome-title" onCancel={e=>{e.preventDefault();leave()}}>
    <div className="entry-top"><span className="brand"><OrbitMark/><span>LUNARFOLIO</span></span><span className="micro">PARIKSHAT SINGH</span></div>
    <div className="entry-body"><div className="entry-copy"><p className="section-kicker"><i/> LUNAR APPROACH</p><h2 id="welcome-title">Hello from<br/>orbit<span>.</span></h2><p>Explore my work in AI, software, and interactive worlds.</p><button autoFocus className="primary" onClick={leave}>Enter Lunarfolio <Icon name="arrow"/></button></div>
    <div className="globe-field"><div className="orbital-line"/><Globe onReady={readyCallback.current}/><span className="micro drag-label">↔ DRAG TO ROTATE</span></div></div>
    <div className="entry-bottom micro"><span role="status">{ready?'●  LUNAR VIEW READY':'◌  LOADING LUNAR VIEW'}</span><span>EARTH’S MOON</span></div>
  </dialog>
}
