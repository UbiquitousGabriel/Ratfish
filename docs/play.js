const main=document.querySelector('main'),key='ratfish.1',soundButton=document.querySelector('#sound')
let scene,drag,card,save,ctx,sound=true
try{save=localStorage.getItem(key);sound=localStorage.getItem(key+'.audio')!=='off'}catch{}
function label(){
 soundButton.textContent=sound?'sound on':'sound off'
 soundButton.setAttribute('aria-pressed',String(sound))
}
function plink(match=false){
 if(!sound||!window.AudioContext)return
 try{
 ctx ||= new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 for(let n=0;n<=(match?1:0);n++){
 const t=ctx.currentTime+n*.11,o=ctx.createOscillator(),g=ctx.createGain(),f=match?360+n*180:185
 o.frequency.setValueAtTime(f*.7,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+.06)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.068,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.21)
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.23)
 }
 }catch{}
}
label()
soundButton.onclick=()=>{
 sound=!sound;label()
 try{localStorage.setItem(key+'.audio',sound?'on':'off')}catch{}
 if(!sound)ctx?.suspend();else plink()
}
const plate=id=>plates.find(p=>p.id===id)
// The ratio holds each drawing's place so the page does not jump while art loads.
const art=id=>'<figure class="'+plate(id).shape+'"><img draggable="false" alt="" style="--shape:'+plate(id).size.join('/')+'" src="art/'+id+'.webp"></figure>'
const order=['right','up','left']
// Every visit opens on the cover. A returning player can pick up where they left off.
function cover(){
 const back=save!=='Intro'&&Object.hasOwn(scenes,save)
 return {type:'cover',choices:back?[{text:'Continue',swipe:'right',to:save},{text:'Start',swipe:'left',to:'Intro'}]:[{text:'Start',swipe:'any',to:'Intro'}]}
}
// The disclaimer opens over the cover or an ending, then returns to the same spot.
const disclaimer='This is Version 2 of Ratfish, a playable storyboard with temporary, AI-assisted illustrations. The story, characters and original Ratfish drawing are my own. To build this version, I photographed more than 200 pages from my personal sketchbooks and used them as the base set for a local image model, which produced early drafts. I then used ChatGPT, guided by the same sketches, to develop the illustrations and help build the game. The pictures are stand-ins, not final artwork. For Version 3, I plan to redraw every scene by hand.'
const aboutLink='<button class="about-link">About the art</button>'
let from='cover',spot=0
function show(id){
 drag=null
 const returning=main.dataset.scene==='about'&&id===from
 if(id==='about'){from=main.dataset.scene;spot=scrollY}
 scene=id==='about'?{type:'about',choices:[{text:'Back',swipe:'any',to:from}]}:scenes[id]||cover()
 const {type,match,choices}=scene
 if(scenes[id])try{localStorage.setItem(key,id)}catch{}
 main.className=type
 main.dataset.scene=id
 let html=''
 const pics=n=>plates.filter(a=>a.scene===id&&a.after_paragraph===n).map(a=>art(a.id)).join('')
 if(type==='cover')html='<h1><span class="sr">Ratfish</span><img alt="" src="art/ui_logo.webp"></h1><p class="byline">A game by <strong>Gabriel Aguilar</strong></p>'+art('intro_ratfish')+'<small>Contains strong language</small>'+aboutLink
 else if(type==='about')html='<p><strong>Disclaimer:</strong> '+disclaimer+'</p>'
 else{
 html+=pics(0)
 if(type==='intro')html+=pics(1)
 scene.text.forEach((t,i)=>{
 let value=t.replaceAll('&','&amp;').replaceAll('<','&lt;')
 if(type==='profile'&&i===0){
 const name=t.split(',')[0]
 value='<span class="sr">'+name+'</span><img class="name" alt="" src="pen/'+name+'.svg"><span class="age">'+t.slice(name.length)+'</span>'
 }
 html+='<p class="'+(match==='Toaster'&&i===0?'appliance':'')+'">'+value+'</p>'
 if(type!=='intro'||i)html+=pics(i+1)
 })
 if(type==='ending'||type==='intro')html+=art('ui_divider_'+(1+['Intro','JessicaDate','EnidDate','MikaelDate','ZaryaDate','EndOfTheLine'].indexOf(id)%3))
 }
 if(type==="ending")html+='<footer class="byline">Created by <strong>Gabriel Aguilar</strong></footer>'+aboutLink
 main.innerHTML='<article>'+html+'</article><nav aria-label="Choices"></nav>'
 card=main.firstElementChild
 for(let c of [...choices].sort((a,b)=>order.indexOf(a.swipe)-order.indexOf(b.swipe))){
 const btn=document.createElement('button')
 btn.innerHTML='<img alt="" src="pen/'+c.swipe+'.svg"><span></span>'
 btn.lastElementChild.textContent=c.text
 btn.lastElementChild.innerHTML=btn.lastElementChild.innerHTML.replace(/&gt;:\($/,'<i>$&</i>')
 btn.dataset.dir=c.swipe
 btn.setAttribute('aria-label',c.text+' ('+(c.swipe==='any'?'either horizontal arrow':c.swipe+' arrow')+')')
 btn.onclick=()=>go(c)
 main.lastElementChild.append(btn)
 }
 const link=card.querySelector('.about-link')
 if(link)link.onclick=()=>{plink();show('about')}
 fit()
 window.scrollTo(0,returning?spot:0)
 warm(id)
}
// Fetch the next scene's first drawing once this one is in, so a swipe lands on a finished page.
const warmed=new Set()
function warm(id){
 if(navigator.connection?.saveData)return
 Promise.all([...main.querySelectorAll('figure img')].map(i=>i.decode().catch(()=>{}))).then(()=>{
 if(main.dataset.scene!==id)return
 for(const c of scene.choices){
 const next=plates.filter(a=>a.scene===c.to).sort((a,b)=>a.after_paragraph-b.after_paragraph)[0]
 if(next&&!warmed.has(next.id)){warmed.add(next.id);new Image().src='art/'+next.id+'.webp'}
 }
 })
}
function go(c){
 if(!c)return
 const matched=scene.type==='profile'&&c.swipe==='right'
 plink(matched)
 if(matched)navigator.vibrate?.(28)
 show(c.to)
}
document.querySelector('#reset').onclick=()=>{
 save=null
 try{localStorage.removeItem(key)}catch{}
 plink();show('cover')
}
const choice=d=>scene.choices.find(c=>c.swipe===d||c.swipe==='any')
window.onkeydown=e=>{
 const d={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up'}[e.key]
 if(!d||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(d==='up'&&!scene.choices.some(c=>c.swipe==='up')&&document.documentElement.scrollHeight>innerHeight)return
 e.preventDefault();go(choice(d))
}
main.onpointerdown=e=>{
 if(!e.isPrimary||e.button||e.target.closest('button'))return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,top:scrollY}
 if(e.isTrusted) main.setPointerCapture(e.pointerId)
}
function move(e){
 if(!drag||drag.id!==e.pointerId)return
 let x=e.clientX-drag.x,y=e.clientY-drag.y
 if(Math.abs(scrollY-drag.top)>2)drag.cancel=true
 let vertical=Math.abs(y)>Math.abs(x)*.85
 let d=vertical?(y<0&&document.documentElement.scrollHeight<=innerHeight?'up':''):x>0?'right':'left'
 let c=d&&!drag.cancel&&Math.max(Math.abs(x),Math.abs(y))>5?choice(d):null
 drag.c=c&&Math.max(Math.abs(x),Math.abs(y))>64?c:null
 card.style.transition='none'
 card.style.transform=vertical?'translateY('+(c?y*.45:0)+'px)':'translateX('+x*.68+'px) rotate('+x*.044+'deg)'

 const stamp=card.querySelector('.stamp')
 if(scene.type==='profile'&&c){
 const yes=c.swipe==='right'
 if(stamp?.dataset.dir!==c.swipe){
 stamp?.remove()
 const img=new Image()
 img.alt='';img.src=yes?'pen/match.svg':'pen/unmatch.svg'
 img.className=yes?'stamp':'stamp no';img.dataset.dir=c.swipe
 card.querySelector('figure').append(img)
 }
 }else stamp?.remove()
 for(let b of main.querySelectorAll('nav button'))b.classList.toggle('on',b.dataset.dir===c?.swipe)
}
main.onpointermove=move
main.onpointerup=main.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(e.type==='pointerup')move(e)
 let c=drag.c;drag=null
 card.style.cssText=''
 card.querySelector('.stamp')?.remove()
 main.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))
 if(e.type==='pointerup')go(c)
}
function fit(){
 if(['profile','chat','cover'].includes(scene.type)){
 let max=scene.type==='profile'?385:scene.type==='cover'?405:330
 main.style.setProperty('--pic',max+'px')
 // The cover drawing is capped by the screen, so shrink from the size it really has.
 if(scene.type==='cover')max=Math.min(max,card.querySelector('figure img').clientHeight)
 const excess=Math.max(0,document.documentElement.scrollHeight-innerHeight)
 let pic=Math.max(90,max-excess-2)
 // A sideways phone scrolls either way, so keep the drawing big enough to enjoy.
 if(max-excess-2<90&&innerWidth>innerHeight)pic=Math.max(90,Math.min(max,innerHeight*.62))
 main.style.setProperty('--pic',pic+'px')
 }
 main.classList.toggle('free',scene.choices.length===3&&document.documentElement.scrollHeight<=innerHeight)
}
window.onresize=fit
new ResizeObserver(()=>{if(!drag)fit()}).observe(document.querySelector('header'))
document.fonts.ready.then(fit)
window.onload=fit
show('cover')
