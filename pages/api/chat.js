import {loadActivity} from '../../server/activity.mjs'
import {chat} from '../../server/guide.mjs'
import catalog from '../../data/catalog.json'
import resume from '../../data/resume.json'
import research from '../../data/research.json'
export default async function handler(req,res){
 const origin=(req.headers['x-forwarded-proto']||'http')+'://'+req.headers.host
 const request=new Request(new URL('/api/chat',origin),{method:req.method,headers:{'Content-Type':req.headers['content-type']||'',...(req.headers.origin?{Origin:req.headers.origin}:{})},body:req.method==='POST'?JSON.stringify(req.body):undefined})
 const reply=await chat(request,process.env,{catalog,resume,research},()=>loadActivity(catalog,process.env))
 res.setHeader('Cache-Control','no-store');res.status(reply.status).json(await reply.json())
}
export const config={api:{bodyParser:{sizeLimit:'24kb'}}}
