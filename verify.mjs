// Run from any directory with Node 18+. Uses only a temporary loopback server.
import {strict as assert} from 'node:assert'
import {readFileSync,readdirSync} from 'node:fs'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {runInNewContext,Script} from 'node:vm'
const root=new URL('./docs/',import.meta.url)
const read=p=>readFileSync(new URL(p,root),'utf8')
const {scenes,plates}=runInNewContext(read('data.js')+'\n;({scenes,plates})',{}, {timeout:2000})
const code=read('play.js'),html=read('index.html')
new Script(code)
assert.match(html,/name="author" content="Gabriel Aguilar"/)
assert.match(code,/A game by <strong>Gabriel Aguilar/)
assert.match(code,/Created by <strong>Gabriel Aguilar/)
assert.match(code,/This is Version 2 of Ratfish/)
assert.match(code,/const order=\['right','up','left'\]/)
const seen=new Set(['Intro'])
let endings=0,choices=0
const paths=new Set(['index.html','.nojekyll','type/LICENSE.txt'])
for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g))paths.add(m[1].split('?')[0])
for(const m of read('style.css').matchAll(/url\(['"]?([^'")]+)['"]?\)/g))paths.add(m[1])
for(const p of plates){
 paths.add('art/'+p.id+'.webp')
 assert.ok(p.size?.length===2&&p.size.every(n=>n>0),'Missing size for '+p.id)
}
for(const icon of ['match','unmatch','icon'])paths.add('pen/'+icon+'.svg')
for(const k of seen){
 const s=scenes[k]
 assert.ok(s,k)
 assert.ok(plates.some(p=>p.scene===k),'Missing drawing for '+k)
 if(s.type==='profile')paths.add('pen/'+s.text[0].split(',')[0]+'.svg')
 if(s.type==='ending'){endings++;assert.equal(s.choices[0].to,'FirstMatch')}
 for(const c of s.choices){
  assert.ok(c.text && Object.hasOwn(scenes,c.to),k)
  paths.add('pen/'+c.swipe+'.svg')
  choices++;seen.add(c.to)
 }
}
assert.deepEqual([seen.size,Object.keys(scenes).length,choices,endings,new Set(plates.map(p=>p.id)).size],[39,39,67,5,57])
const files=new Map()
function collect(dir=''){
 for(const item of readdirSync(new URL(dir,root),{withFileTypes:true})){
  const file=dir+item.name
  if(item.isDirectory())collect(file+'/')
  else if(item.isFile())files.set(file,readFileSync(new URL(file,root)))
 }
}
collect()
const prefix='/ratfish/'
const server=createServer((req,res)=>{
 const path=req.url===prefix?'index.html':req.url.slice(prefix.length)
 if(!req.url.startsWith(prefix)||!files.has(path)){res.writeHead(404);res.end();return}
 res.end(files.get(path))
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
try{
 const base='http://127.0.0.1:'+server.address().port+prefix
 for(const p of paths){
  assert.ok(files.has(p),'Missing or incorrectly capitalized file '+p)
  const url=new URL(p==='index.html'?'./':p,base)
  assert.ok(url.href.startsWith(base),p)
  const response=await fetch(url)
  assert.equal(response.status,200,p)
  const bytes=Buffer.from(await response.arrayBuffer())
  assert.ok(bytes.length||p==='.nojekyll',p)
  assert.ok(bytes.equals(files.get(p)),p)
 }
 console.log('Passed. 39 scenes, 67 choices, 5 endings, 57 drawings and '+paths.size+' project-relative paths.')
}finally{server.close();server.closeAllConnections()}
