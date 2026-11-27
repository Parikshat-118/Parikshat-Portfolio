import {readdir,readFile,mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'

// Vercel serves the pages and API routes from the Next.js build.
if (process.env.VERCEL === '1') process.exit(0)

const assets={}
async function collect(dir,base=''){
 for(const entry of await readdir(dir,{withFileTypes:true})){
   const file=path.join(dir,entry.name),key=base+'/'+entry.name
   if(entry.isDirectory())await collect(file,key)
   else assets[key]=(await readFile(file)).toString('base64')
 }
}
await collect('out')
const activity=await readFile('server/activity.mjs','utf8')
const guide=await readFile('server/guide.mjs','utf8')
const catalog=JSON.parse(await readFile('data/catalog.json','utf8'))
const resume=JSON.parse(await readFile('data/resume.json','utf8'))
const research=JSON.parse(await readFile('data/research.json','utf8'))
const handler=await readFile('server/worker.mjs','utf8')
await mkdir('dist/server',{recursive:true})
await writeFile('dist/server/index.js',[activity,guide,'const data='+JSON.stringify({catalog,resume,research}),'const files='+JSON.stringify(assets),handler].join('\n'))
console.log('Prepared portfolio worker with '+Object.keys(assets).length+' static assets.')
