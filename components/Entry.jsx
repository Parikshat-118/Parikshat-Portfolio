'use client'
import {useEffect,useRef} from 'react'
import {OrbitMark} from './Icons'

function Globe() {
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
        node.appendChild(renderer.domElement);node.classList.add('rendered')
        renderer.setAnimationLoop(now=>{
          if(document.hidden||now-then<31)return
          if(!motion.matches&&!drag.current)rotation.current.y+=Math.min(now-then,50)*.000055
          then=now;globe.rotation.set(rotation.current.x,rotation.current.y,-.1);renderer.render(scene,camera)
        })
      })
      dispose=()=>{resize.disconnect();renderer.setAnimationLoop(null);texture.dispose();material.dispose();geometry.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
    }
    render().catch(()=>{/* The textured CSS globe remains available. */})
    return ()=>{closed=true;dispose()}
  },[])
  return <div ref={host} className="entry-globe" tabIndex={0} role="group" aria-label="Rotate the Moon by dragging or using arrow keys"
    onPointerDown={e=>{drag.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{if(drag.current){rotate(e.clientX-drag.current[0],e.clientY-drag.current[1]);drag.current=[e.clientX,e.clientY]}}}
    onLostPointerCapture={()=>{drag.current=null}} onKeyDown={e=>{const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(step){e.preventDefault();rotate(...step)}}}/>
}
export default function Entry({leave}){
  const ref=useRef(null)
  const meter=useRef(null)
  useEffect(()=>{
    const dialog=ref.current
    const remaining=Math.max(0,window.lunarIntroUntil-performance.now())
    if(!remaining){leave();return}
    dialog.showModal()
    delete document.documentElement.dataset.entryLoading
    const overflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    const fill=meter.current.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:remaining,fill:'forwards'})
    const fade=reduced?null:dialog.animate([{opacity:1},{opacity:0}],{duration:Math.min(400,remaining),delay:Math.max(0,remaining-400),fill:'forwards'})
    const finish=setTimeout(leave,remaining)
    return ()=>{clearTimeout(finish);fill.cancel();fade?.cancel();dialog.close();document.body.style.overflow=overflow}
  },[leave])
  return <dialog ref={ref} className="entry" aria-label="Opening Lunarfolio" onCancel={e=>{e.preventDefault();leave()}}>
    <div className="load-mark"><OrbitMark size={26}/><span>LUNARFOLIO</span></div>
    <div className="load-globe"><Globe/></div>
    <div className="load-caption"><span role="status">Loading Lunarfolio</span><div className="load-track" aria-hidden="true"><i ref={meter}/></div></div>
  </dialog>
}
