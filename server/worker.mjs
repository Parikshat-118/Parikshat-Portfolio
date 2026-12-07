// Asset and portfolio data constants are assembled by scripts/build-worker.mjs.
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',txt:'text/plain',json:'application/json',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',ttf:'font/ttf',mp3:'audio/mpeg',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
export default {async fetch(request,env){
 const url=new URL(request.url)
 const readActivity=()=>loadActivity(data.catalog,env)
 if(url.pathname==='/api/activity'||url.pathname==='/api/activity/'){
   if(request.method!=='GET')return Response.json({error:'Use GET.'},{status:405,headers:{Allow:'GET'}})
   return Response.json(await readActivity(),{headers:{'Cache-Control':'no-store'}})
 }
 if(url.pathname==='/api/chat'||url.pathname==='/api/chat/')return chat(request,env,data,readActivity)
 if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405})
 const pathname=url.pathname
 // Next's router flattens exported segment filenames in its prefetch URLs.
 const segment=pathname.replace(/(\/__next\.[^/.]+)\.(__PAGE__\.txt)$/,'$1/$2')
 const key=[pathname,segment,pathname.replace(/\/$/,'')+'/index.html'].find(k=>Object.hasOwn(files,k))||'/404.html'
 const type=types[key.split('.').pop()]||'application/octet-stream'
 const headers={'Content-Type':type,'Cache-Control':key.startsWith('/_next/static/')?'public, max-age=31536000, immutable':'no-cache'}
 if(key.endsWith('.docx'))headers['Content-Disposition']='attachment; filename="Parikshat-Singh-Resume.docx"'
 const binary=request.method==='HEAD'?null:Uint8Array.from(atob(files[key]),c=>c.charCodeAt(0))
 return new Response(binary,{status:key==='/404.html'?404:200,headers})
}}
