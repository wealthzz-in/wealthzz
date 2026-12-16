(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),cash=n=>'₹'+Math.round(n).toLocaleString('en-IN')
const wide=()=>innerWidth>760
const photos=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('near');photos.unobserve(e.target)}
}),{rootMargin:'350px'})
all('.portrait,.familyMap,.views').forEach(el=>photos.observe(el))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let motion=!reduced.matches,context,animated
try{motion=motion&&sessionStorage.getItem('w-motion')!=='off'}catch{}
if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger)
const press=(b,q)=>all(q).forEach(el=>el.setAttribute('aria-pressed',b===el))
const fade=el=>{if(motion&&el)gsap.fromTo(el,{opacity:0,y:12},{opacity:1,y:0,duration:.34,overwrite:true})}
function tally(el,n,from){
 const o={n:from??Number(el.textContent.replace(/[^0-9]/g,''))}
 if(el.counter)gsap.killTweensOf(el.counter)
 el.counter=o
 gsap.to(o,{n,duration:motion?.6:0,ease:'power2.out',onUpdate:()=>el.textContent=cash(o.n)})
}
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}

/* Split a heading into masked words, keeping <em> and <br>. */
function words(el){
 if(!el.dataset.split){
  el.dataset.split='1'
  const walk=node=>{for(const child of Array.from(node.childNodes)){
   if(child.nodeType===3){
    const frag=document.createDocumentFragment()
    for(const part of child.textContent.split(/(\s+)/)){
     if(!part)continue
     if(/^\s+$/.test(part)){frag.append(part);continue}
     const w=make('span','w'),s=make('span','',part);w.append(s);frag.append(w)
    }
    child.replaceWith(frag)
   }else if(child.nodeType===1&&child.tagName!=='BR')walk(child)
  }}
  walk(el)
 }
 return el.querySelectorAll('.w>span')
}

/* Header */
const header=$('header'),menu=$('#menu'),pop=$('.popover button')
function toggle(btn,open){btn.setAttribute('aria-expanded',open);$('#'+btn.getAttribute('aria-controls')).classList.toggle('open',open)}
for(const el of [menu,pop])el.onclick=()=>toggle(el,el.getAttribute('aria-expanded')!=='true')
let menuDelay
$('.popover').onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>960)menuDelay=setTimeout(()=>toggle(pop,true),210)}
$('.popover').onpointerleave=()=>{clearTimeout(menuDelay);toggle(pop,false)}
document.addEventListener('click',e=>{if(!e.target.closest('.popover'))toggle(pop,false);if(!e.target.closest('header'))toggle(menu,false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#nav.open'))menu.focus();else if($('#paths.open'))pop.focus();toggle(menu,false);toggle(pop,false)}})
header.onfocusout=e=>{if(!header.contains(e.relatedTarget)){toggle(pop,false);toggle(menu,false)}}
const topState=()=>header.classList.toggle('scrolled',scrollY>6)
topState();addEventListener('scroll',topState,{passive:true})

function bursts(node,count=23){
 if(!motion||!node)return
 const r=node.getBoundingClientRect(),pieces=[]
 for(let i=0;i<count;i++){
  const el=make('i')
  el.style.cssText='pointer-events:none;position:fixed;z-index:25;width:7px;height:11px;left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;background:'+['#087652','#ffaf12','#e05729','#834ac5'][i%4]
  document.body.append(el);pieces.push(el)
 }
 gsap.to(pieces,{x:()=>gsap.utils.random(-180,180),rotation:()=>gsap.utils.random(-400,400),duration:1,ease:'power2.out'})
 gsap.timeline({onComplete:()=>pieces.forEach(el=>el.remove())}).to(pieces,{y:()=>gsap.utils.random(-195,-35),duration:.42,ease:'power3.out'}).to(pieces,{y:90,opacity:0,duration:.58,ease:'power2.in'})
}

/* Smooth scrolling, synced with ScrollTrigger */
let lenis
const lenisTick=t=>lenis&&lenis.raf(t*1000)
function smooth(on){
 if(on&&!lenis&&window.Lenis&&wide()){
  lenis=new Lenis({lerp:.12,anchors:{offset:-84}})
  lenis.on('scroll',()=>window.ScrollTrigger&&ScrollTrigger.update())
  gsap.ticker.add(lenisTick);gsap.ticker.lagSmoothing(0)
 }
 if(!on&&lenis){gsap.ticker.remove(lenisTick);lenis.destroy();lenis=null}
}

/* Hero background: a quiet dot field. Dots swell toward the cursor, and a ripple runs out when a blessing lands. */
let field
const heroEl=$('.hero')
if(heroEl){
 const cv=make('canvas','field');cv.setAttribute('aria-hidden','true');heroEl.prepend(cv)
 const g=cv.getContext('2d'),GAP=30,LENS=210
 let W=0,H=0,dpr=1,dots=new Float32Array(0),raf=0,running=false,inView=true
 const m={x:-999,y:-999,tx:-999,ty:-999,a:0,ta:0},rings=[]
 function size(){
  dpr=Math.min(2,devicePixelRatio||1);W=heroEl.clientWidth;H=heroEl.clientHeight
  cv.width=W*dpr;cv.height=H*dpr
  const pts=[],ox=(W%GAP)/2+GAP/2,oy=(H%GAP)/2+GAP/2
  for(let y=oy;y<H;y+=GAP)for(let x=ox;x<W;x+=GAP)pts.push(x,y)
  dots=new Float32Array(pts);paint(performance.now())
 }
 function paint(t){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H)
  m.x+=(m.tx-m.x)*.14;m.y+=(m.ty-m.y)*.14;m.a+=(m.ta-m.a)*.07
  for(let r=rings.length-1;r>=0;r--){const o=rings[r],age=(t-o.t0)/1000;if(age>1.7){rings.splice(r,1);continue}o.rad=age*560;o.s=(1-age/1.7)*.9}
  const calm=!running
  for(let i=0;i<dots.length;i+=2){
   const x=dots[i],y=dots[i+1]
   let k=0,px=x,py=y
   const dx=x-m.x,dy=y-m.y,d=Math.sqrt(dx*dx+dy*dy)
   if(m.a>.01&&d<LENS){const f=1-d/LENS;k=f*f*m.a}
   for(const o of rings){const band=Math.abs(Math.hypot(x-o.x,y-o.y)-o.rad);if(band<46)k=Math.max(k,(1-band/46)*o.s)}
   if(k>0&&d>0&&m.a>.01&&d<LENS){px+=dx/d*k*7;py+=dy/d*k*7}
   const breathe=calm?.5:.5+.5*Math.sin(t/1500+x*.011+y*.009)
   const rad=1.05+breathe*.4+k*2.5
   g.fillStyle=k>.03?'rgba(0,97,67,'+(.2+k*.62).toFixed(3)+')':'rgba(146,100,8,'+(.15+breathe*.07).toFixed(3)+')'
   g.beginPath();g.arc(px,py,rad,0,6.2832);g.fill()
  }
 }
 const loop=t=>{paint(t);raf=running&&inView?requestAnimationFrame(loop):0}
 const start=()=>{if(running&&inView&&!raf)raf=requestAnimationFrame(loop)}
 heroEl.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!running)return;const r=heroEl.getBoundingClientRect();m.tx=e.clientX-r.left;m.ty=e.clientY-r.top;if(m.a<.02){m.x=m.tx;m.y=m.ty}m.ta=1})
 heroEl.addEventListener('pointerleave',()=>{m.ta=0})
 new IntersectionObserver(([e])=>{inView=e.isIntersecting;start()}).observe(heroEl)
 new ResizeObserver(size).observe(heroEl)
 field={
  set(on){running=on;if(!on){cancelAnimationFrame(raf);raf=0;m.ta=m.a=0;rings.length=0;paint(0)}else start()},
  ripple(el){if(!running||!el)return;const a=heroEl.getBoundingClientRect(),b=el.getBoundingClientRect();rings.push({x:b.left+b.width/2-a.left,y:b.top+b.height/2-a.top,t0:performance.now(),rad:0,s:.9});if(rings.length>3)rings.shift();start()}
 }
}

/* Hero: the balance grows one occasion at a time */
let demo
const scene=$('.scene')
if(scene){
 const occ=JSON.parse(scene.dataset.occasions),sums=JSON.parse(scene.dataset.sums),n=occ.length,W=260,stepW=W/n
 const money=$('.money'),lines=all('.phoneLine b'),gain=$('.gain'),note=$('.scene .note'),slip=$('.slip'),segs=all('.occSeg'),label=$('.occName'),grow=$('#growRect'),play=$('.occPlay'),rig=$('.rig')
 const widthFor=i=>i<0?0:i>=n-1?W:Math.round((i+1)*stepW+8)-1
 let cur=n-1,tl,fill,auto=true,visible=true
 function paintNote(o){
  const who=note.querySelector('.who'),b=note.querySelector('b')
  const face=o.pic?make('i','pic p'+o.pic):make('i','mono',o.who[0])
  if(!o.pic)face.style.setProperty('--c',o.c)
  who.replaceChildren(face)
  b.replaceChildren(o.who,make('em','',' · '+o.name))
  note.querySelector('small').textContent='“'+o.wish+'”'
  note.querySelector('strong').textContent='+'+cash(o.amt)
 }
 function paintSlip(o){slip.style.setProperty('--c',o.c);slip.querySelector('span').textContent=o.name;slip.querySelector('strong').textContent=cash(o.amt)}
 function totals(i,animate){
  const t=i<0?0:sums[i]
  if(animate){tally(money,t);lines.forEach((b,k)=>tally(b,t*[.5,.3,.2][k]))}
  else{money.textContent=cash(t);lines.forEach((b,k)=>b.textContent=cash(t*[.5,.3,.2][k]))}
  gain.textContent=i<0?'Waiting for the first blessing':i===n-1?n+' blessings · '+n+' occasions':(i+1)+' blessing'+(i?'s':'')+' so far'
 }
 function marks(i){
  segs.forEach((s,k)=>{s.setAttribute('aria-current',k===i);s.querySelector('i').style.setProperty('--p',k<i?'100%':'0%')})
  label.textContent=occ[i].name
 }
 function still(i){
  tl&&tl.kill();fill&&fill.kill();cur=i
  const o=occ[i];marks(i);paintNote(o);paintSlip(o);totals(i)
  segs[i].querySelector('i').style.setProperty('--p','100%')
  gsap.set(grow,{attr:{width:widthFor(i)}});gsap.set([note,slip],{clearProps:'all'})
 }
 function hold(){
  if(!auto||!visible||!motion)return
  fill=gsap.fromTo(segs[cur].querySelector('i'),{'--p':'0%'},{'--p':'100%',duration:2.8,ease:'none',onComplete:()=>go((cur+1)%n)})
 }
 function go(i){
  if(!motion)return still(i)
  tl&&tl.kill();fill&&fill.kill();cur=i
  const o=occ[i]
  marks(i)
  tl=gsap.timeline({onComplete:hold})
  if(i===0)tl.to(grow,{attr:{width:0},duration:.6,ease:'power2.inOut'}).call(()=>totals(-1,true),null,0)
  tl.to(slip,{x:50,y:-40,rotation:26,autoAlpha:0,duration:.28,ease:'power2.in'})
   .call(()=>paintSlip(o))
   .fromTo(slip,{x:110,y:-70,rotation:34,scale:.8,autoAlpha:0},{x:0,y:0,rotation:12,scale:1,autoAlpha:1,duration:.62,ease:'back.out(1.7)'})
   .to(slip,{x:-170,y:120,scale:.16,rotation:-12,autoAlpha:0,duration:.5,ease:'power3.in'},'+=.6')
   .call(()=>{totals(i,true);bursts($('.balance'),14);field&&field.ripple($('.balance'))})
   .to(grow,{attr:{width:widthFor(i)},duration:.8,ease:'power3.out'},'<')
   .fromTo('.balance',{scale:1},{scale:1.035,yoyo:true,repeat:1,duration:.16,ease:'power1.out'},'<')
   .to(note,{autoAlpha:0,x:-30,duration:.2},'<')
   .call(()=>paintNote(o))
   .fromTo(note,{x:-90,autoAlpha:0,scale:.7},{x:0,autoAlpha:1,scale:1,duration:.56,ease:'back.out(1.55)'})
   .to(slip,{x:0,y:0,scale:1,rotation:12,autoAlpha:1,duration:.45,ease:'power2.out'},'<.12')
 }
 function setAuto(on){
  auto=on;play.setAttribute('aria-pressed',on);play.setAttribute('aria-label',on?'Pause the demo':'Play the demo')
  if(!on){fill&&fill.pause();return}
  if(fill&&fill.paused()&&fill.progress()<1)fill.resume()
  else if(!(tl&&tl.isActive()))hold()
 }
 play.onclick=()=>setAuto(!auto)
 segs.forEach((s,i)=>s.onclick=()=>motion?go(i):still(i))
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!motion)return;if(!visible)fill&&fill.pause();else if(auto)setAuto(true)}).observe(scene)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)fill&&fill.pause();else if(auto&&visible&&motion)setAuto(true)})
 let delay
 demo={reset(){
  clearTimeout(delay);still(n-1)
  play.hidden=!motion
  if(motion)delay=setTimeout(()=>go(0),1100)
 }}
 scene.onpointermove=e=>{
  if(!motion||e.pointerType!=='mouse')return
  const r=e.currentTarget.getBoundingClientRect()
  gsap.to(rig,{rotationY:18*((e.clientX-r.x)/r.width-.5),rotationX:-13*((e.clientY-r.y)/r.height-.5),overwrite:'auto',duration:.4})
 }
 scene.onpointerleave=()=>gsap.to(rig,{rotationY:0,rotationX:0,duration:.5})
}

const unfold=$('#unfold')
if(unfold){
 let open=false
 unfold.onclick=()=>{
 open=!open
 const art=$('.envelope .letterArt')
 gsap.to(art.querySelector('.paper'),{yPercent:open?-30:0,rotation:open?10:0,duration:motion?.62:0,ease:'power3.inOut'})
 gsap.to(art,{yPercent:open?18:0,scale:open?.88:1,duration:motion?.62:0})
 art.querySelector('.paper span').textContent=open?'Mira’s blessings · Family mix':'Join us on Saturday at 4 pm'
 art.querySelector('.paper small').textContent=open?'50% FD · 30% fund · 20% gold':'A birthday invitation'
 unfold.firstChild.textContent=open?'Close invitation ':'Open the invitation '
 if(open)bursts(art.querySelector('.seal'))
 }
}
function accordion(selector,after){
 const buttons=all(selector)
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  buttons.forEach(b=>{b.setAttribute('aria-expanded',b===btn);b.querySelector('small').hidden=b!==btn})
  fade(btn.querySelector('small'));after&&after(i)
  window.ScrollTrigger&&ScrollTrigger.refresh()
 })
}

/* Invitation: steps and occasions share one card */
const stage=$('.inviteStage')
if(stage){
 const inv=JSON.parse(stage.dataset.invites),card=$('.demoCard')
 let occ=0,stepNow=1
 function paint(){
  const o=inv[occ]
  const [l,t,w]=[['YOUR CHILD','Mira Sharma','Account ready'],[o.label,o.title,o.when],['BLESSING LINK','Invite ready!','Share on WhatsApp'],['BLESSINGS SO FAR',cash(9704),'4 blessings']][stepNow]
  $('.cardLabel').textContent=l;card.querySelector('strong').textContent=t;card.querySelector('b').textContent=w
 }
 accordion('[data-step]',i=>{
  stepNow=i;paint()
  if(motion)gsap.fromTo(card,{rotationY:-60,scale:.9},{rotationY:0,scale:1,duration:.58,ease:'back.out(1.35)',overwrite:true})
 })
 all('.styles button').forEach((b,i)=>b.onclick=()=>{
  press(b,'.styles button');occ=i;card.dataset.style=String(i)
  if(stepNow!==1)all('[data-step]')[1].click()
  else{paint();if(motion)gsap.fromTo(card,{y:-22,rotation:-10},{y:0,rotation:0,duration:.45,ease:'back.out(1.3)'})}
 })
}
accordion('[data-trail]')

/* Everyone who loves her: a still diagram that assembles once on scroll */
let orbitDemo
const orbit=$('.orbitStage')
if($('#amount')){
 const sliders=all('[data-part]'),amt=$('#amount')
 function calculate(){
 const cents=+amt.value
 $('#total').textContent=cash(cents)
 sliders.forEach((el,i)=>{
 const n=+el.value
 all('.figure strong')[i].textContent=cash(cents*n/100)
 all('.figure output')[i].textContent=n+'%'
 all('.invest .bar i')[i].style.width=n+'%'
 if(motion)gsap.to(all('.obj')[i],{scale:.83+n/310,duration:.32,overwrite:true})
 })
 }
 amt.oninput=calculate
 sliders.forEach(el=>el.oninput=()=>{
 const [a,b]=sliders.filter(s=>s!==el),left=100-Number(el.value),sum=+a.value+Number(b.value)
 a.value=Math.round(left*(sum?+a.value/sum:.5));b.value=left-a.value;calculate()
 })
 $('.reset').onclick=()=>{sliders.forEach((el,i)=>el.value=[50,30,20][i]);calculate()}
 let library=false
 function loadCoin(){
  if(!motion||library||(navigator.connection&&navigator.connection.saveData))return
  library=true
  const script=make('script')
  script.src='three.min.js'
  script.onload=()=>{const s=make('script');s.src='gold.js';document.body.append(s)}
  document.body.append(script)
 }
 const watch=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))loadCoin()},{rootMargin:'250px'})
 watch.observe($('.obj2'))
 all('.spinner').forEach((button,i)=>{
 let start,angle=0,pos={y:0,x:0}
 const render=()=>{
  if(i===2&&window.turnGold){window.turnGold(pos.x,pos.y);return}
  gsap.set(button,{rotationY:pos.y,rotationX:pos.x})
 }
 button.onpointerdown=e=>{if(e.button!==0)return;gsap.killTweensOf(pos);button.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY};angle=pos.y}
 button.onpointermove=e=>{if(!start)return;pos.y=angle+(e.clientX-start.x)*1.4;pos.x=(start.y-e.clientY)*.4;render()}
 button.onlostpointercapture=()=>{if(!start)return;const diff=pos.y-angle;start=null;let target=360*Math.round(pos.y/360)
 if(Math.abs(diff)<6)target+=360
 gsap.to(pos,{x:0,y:target,duration:motion?.95:0,ease:'power3.out',onUpdate:render})}
 button.onclick=e=>{if(!e.detail)gsap.to(pos,{y:pos.y+360,duration:motion?.9:0,onUpdate:render})}
 button.onpointerenter=()=>{if(!start&&motion)gsap.to(pos,{x:11,y:Math.round(pos.y/360)*360+18,duration:.4,onUpdate:render,overwrite:true})}
 button.onpointerleave=()=>{if(!start)gsap.to(pos,{x:0,y:Math.round(pos.y/360)*360,duration:motion?.54:0,onUpdate:render,overwrite:true})}
 })
}

/* Handover */
let ageManual=false
function updateAge(age){
 const index=age<11?0:age<17?1:2
 $('#years').value=age
 $('.age b').textContent='Age '+age
 $('.age output').textContent=cash(10000*Math.min(12,age-5))
 const big=$('.bigAge');if(big)big.textContent=age
 all('.portrait div').forEach((el,i)=>gsap.to(el,{opacity:i===index?1:0,duration:motion?.36:0,overwrite:true}))
 $('#memoryText').textContent=age===18?'After identity checks, Mira takes control. Every message stays with her.':age===6?'Her first year of blessings is in.':age<11?'Another Eid, another Diwali, another birthday. Another round of blessings.':'Mira takes up photography. Her family keeps blessing her.'
}
if($('#years'))$('#years').oninput=e=>{ageManual=true;updateAge(+e.target.value)}
all('.activity').forEach(b=>b.onclick=()=>{
 const text=b.querySelector('small')
 text.hidden=!text.hidden
 b.setAttribute('aria-expanded',!text.hidden)
 if(!text.hidden)fade(text)
})
if($('#option')){
 const option=$('#option')
 option.onchange=()=>{ $('#exampleSplit').textContent=option.selectedIndex?'100% '+option.value:'50% FD · 30% fund · 20% gold';fade($('#exampleSplit')) }
 all('[data-choose]').forEach(b=>b.onclick=()=>{press(b,'[data-choose]');tally($('.giftChoice strong'),+b.dataset.choose)})
}
all('[data-view]').forEach((b,i)=>b.onclick=()=>{
 press(b,'[data-view]')
 all('.frame .screen').forEach((el,j)=>el.hidden=i!==j);$('.frame').scrollTop=0
 all('.viewText').forEach((el,j)=>el.hidden=i!==j)
 fade(all('.viewText')[i])
 if(motion)gsap.fromTo('.frame',{rotationY:-25,x:15},{rotationY:0,x:0,ease:'power3.out',duration:.55})
})
if($('#fx')){
 let cur=0
 const change=()=>{
 const n=+$('#fx').value,r=[84,108,23][cur]
 $('#quote').textContent=['USD','GBP','AED'][cur]+' '+n+' → '+cash(n*r)
 $('#rate').textContent='Demo rate of ₹'+r+' per '+['USD','GBP','AED'][cur]+'.'
 }
 $('#fx').oninput=change
 all('[data-country]').forEach((b,i)=>b.onclick=()=>{
 cur=i;press(b,'[data-country]');change();$('.earth span').textContent=b.textContent
 if(motion)gsap.fromTo('.earth path',{strokeDasharray:420,strokeDashoffset:420},{strokeDashoffset:0,duration:.8,clearProps:'strokeDasharray,strokeDashoffset'})
 })
}

all('details').forEach(el=>el.ontoggle=()=>{if(el.open)fade(el.querySelector('p'));window.ScrollTrigger&&ScrollTrigger.refresh()})
if($('#search')){
 let filter='All'
 function search(){
 const q=$('#search').value.trim().toLowerCase()
 let found=0
 all('details').forEach(row=>{row.hidden=(filter!=='All'&&filter!==row.dataset.group)||!row.textContent.toLowerCase().includes(q);if(!row.hidden)found++})
 $('.empty').hidden=!!found
 }
 all('.filters button').forEach(b=>b.onclick=()=>{filter=b.textContent;press(b,'.filters button');search()})
 $('#search').oninput=search
}
if($('form')){
 const form=$('form'),done=$('.done')
 all('.channel button').forEach((b,i)=>b.onclick=()=>{
 press(b,'.channel button')
 const contact=$('#address');contact.type=i?'tel':'email';contact.value='';contact.setCustomValidity('')
 $('#channel').textContent=i?'WhatsApp number with country code':'Email address'
 contact.placeholder=i?'+91 00000 00000':'hello@example.com'
 })
 form.onsubmit=e=>{
 e.preventDefault()
 const t=$('input[type=tel]')
 if(t&&!/^\+[1-9]\d{7,14}$/.test(t.value.replaceAll(' ',''))){
 t.setCustomValidity('Enter +, your country code and 8 to 15 digits.');t.reportValidity();t.oninput=()=>t.setCustomValidity('');return
 }
 form.reset();form.hidden=true;done.hidden=false;done.focus();bursts(done.querySelector('svg'));fade(done)
 }
 $('#again').onclick=()=>{form.hidden=false;done.hidden=true;form.querySelector('input').focus()}
}

/* Static states used when motion is off or the screen is narrow */
function settle(){
 for(const el of all('.pinned'))el.classList.remove('pinned')
 const out=$('.yearTotal output')
 if(out){out.textContent=cash(+out.dataset.total);$('.yearCount').textContent=all('.env:not(.envEnd)').length;$('.yearProgress i').style.transform='scaleX(1)'}
}

function animate(){
 animated&&animated.revert()
 context&&context.revert()
 settle()
 document.documentElement.classList.toggle('quiet',!motion)
 $('#motion').textContent=motion?'Motion on':'Motion off'
 $('#motion').setAttribute('aria-pressed',motion)
 smooth(motion)
 field&&field.set(motion)
 demo&&demo.reset()
 orbitDemo&&orbitDemo.reset()
 if(!motion)return
 context=gsap.context(()=>{
 function from(selector,vars){const arr=all(selector);if(arr.length)gsap.from(arr,vars)}
 /* One opening sequence: headline words rise, then the product arrives */
 const h1=$('.pitch h1')
 if(h1){
  const intro=gsap.timeline({defaults:{ease:'power4.out'}})
  intro.from('.pitch .status',{y:16,opacity:0,duration:.5})
   .from(words(h1),{yPercent:115,rotation:4,duration:1,stagger:.06},'<.05')
   .from('.pitch p,.pitch .actions,.pitch .flags',{y:24,opacity:0,stagger:.09,duration:.7},'<.45')
  if(wide()){
   intro.from('.mobile',{rotation:12,y:90,opacity:0,duration:1.05,ease:'back.out(1.18)'},.25)
    .from('.orbit',{scale:.4,opacity:0,duration:1.2,ease:'expo.out'},.2)
    .from('.giftIcon',{scale:.13,rotation:110,duration:.9,ease:'back.out(1.7)'},.6)
    .from('.occBar',{y:30,opacity:0,duration:.6},.9)
  }
 }
 const lead=$('.lead:not(.forms .lead)')
 if(lead){
  gsap.timeline({defaults:{ease:'power4.out'}})
   .from(lead.querySelector('small'),{y:14,opacity:0,duration:.5})
   .from(words(lead.querySelector('h1')),{yPercent:115,rotation:3,duration:.95,stagger:.05},'<.05')
   .from(lead.querySelector('p'),{y:20,opacity:0,duration:.7},'<.4')
   .from(lead.querySelectorAll('.la'),{scale:0,rotation:()=>gsap.utils.random(-60,60),opacity:0,duration:1,stagger:.08,ease:'back.out(1.6)'},.2)
 }
 from('.familyShot',{clipPath:'inset(40% 0 40% 0 round 25px)',duration:.93,ease:'power3.out'})
 from('.familyShot .note',{x:80,opacity:0,delay:.6,duration:.54})
 from('.envelope .letterArt',{y:48,opacity:0,duration:.72})
 from('.envelope .paper',{yPercent:32,duration:.75,delay:.25,ease:'back.out(1.2)'})
 from('form',{opacity:0,y:36,duration:.7})
 from('.legal article>div',{opacity:0,y:22,stagger:.09})
 })
 scrollMotion()
}

function scrollMotion(){
 animated&&animated.revert()
 if(!motion||!window.ScrollTrigger)return
 animated=gsap.context(()=>{
 const once=(el,start='top 86%')=>({trigger:el,start,once:true})

 /* Headlines: words rise out of a mask as each section arrives */
 for(const h of all('.block:not(.circle) h2,.pad h2,.year h2,.follow h2,.never h3,.compare h1,.legal h1,.forms h1,.securityCopy h2'))
  gsap.from(words(h),{yPercent:115,rotation:3,duration:.9,stagger:.045,ease:'power4.out',scrollTrigger:once(h,'top 88%')})
 for(const el of all('.block:not(.circle) .copy>small:first-child,.year .copy>small:first-child,.follow .copy>small:first-child,.overline'))gsap.from(el,{x:-14,opacity:0,duration:.6,scrollTrigger:once(el,'top 90%')})
 for(const c of all('.block:not(.circle) .copy,.investHead,.follow .copy')){
  const kids=Array.from(c.children).filter(k=>!/^H[12]$/.test(k.tagName)&&!(k.tagName==='SMALL'&&k===c.firstElementChild))
  if(kids.length)gsap.from(kids,{y:26,opacity:0,duration:.7,stagger:.07,ease:'power2.out',scrollTrigger:once(c,'top 80%')})
 }
 for(const el of all('.questions details'))gsap.from(el,{y:20,opacity:0,duration:.5,scrollTrigger:once(el,'top 94%')})

 /* Hero comes apart in depth as you scroll away */
 if($('.hero.index')&&wide()){
  gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}})
   .to('.rigWrap',{y:150,rotationX:16,scale:.92},0)
   .to('.lyr.lg',{y:-260,rotation:-28},0)
   .to('.lyr.ls',{y:-170,x:50},0)
   .to('.lyr.ln',{y:-80,x:-40},0)
   .to('.orbit',{scale:1.3,opacity:.5},0)
   .to('.occBar',{y:60,opacity:0},0)
   .to('.pitch',{y:90,opacity:.2},0)
 }
 for(const el of all('.memoryPic img,.familyShot img'))gsap.fromTo(el,{scale:1.18,yPercent:-6},{scale:1,yPercent:6,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.4}})
 for(const el of all('.demoCard,.frame'))gsap.from(el,{y:70,rotation:-7,scrollTrigger:{trigger:el.parentElement,start:'top 96%',end:'center 70%',scrub:.32}})
 if(orbit){
  gsap.timeline({scrollTrigger:once(orbit,'top 82%')})
   .from(orbit.querySelector('.mira'),{scale:.4,opacity:0,duration:.8,ease:'back.out(1.6)'})
   .from(orbit.querySelectorAll('.node'),{scale:0,opacity:0,duration:.6,stagger:.07,ease:'back.out(1.8)'},'<.15')
   .from(orbit.querySelectorAll('.spokes line'),{opacity:0,duration:.7,stagger:.08},'<.25')
 }
 if($('.objects')){
  gsap.from('.obj .spinner',{rotationX:45,y:60,opacity:0,stagger:.11,duration:.8,ease:'back.out(1.35)',scrollTrigger:once('.objects','top 84%')})
  gsap.from('.fund i',{scaleY:0,stagger:.08,ease:'back.out(1.5)',scrollTrigger:{trigger:'.fund',start:'top 86%'}})
  if(wide())all('.obj').forEach((o,i)=>gsap.fromTo(o,{y:[30,60,40][i]},{y:-[30,60,40][i],ease:'none',scrollTrigger:{trigger:'.objects',start:'top bottom',end:'bottom top',scrub:.5}}))
 }
 for(const el of all('.close .paper,.letterStory .paper'))gsap.from(el,{rotation:-12,yPercent:40,scrollTrigger:{trigger:el.parentElement,start:'top 90%',end:'center 65%',scrub:.25}})
 for(const el of all('.close .letterArt,.letterStory .letterArt'))gsap.fromTo(el,{y:70},{y:-10,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.5}})
 if($('.earth'))gsap.fromTo('.earth',{rotation:-40},{rotation:-6,ease:'none',scrollTrigger:{trigger:'.world',start:'top bottom',end:'center center',scrub:.5}})

 /* Page openers: floating objects drift at their own depth */
 for(const lead of all('.lead'))for(const la of lead.querySelectorAll('.la')){
  const d=+la.dataset.depth||1
  gsap.to(la,{y:-140*d,rotation:d*12,ease:'none',scrollTrigger:{trigger:lead,start:'top top',end:'bottom top',scrub:.5}})
 }

 /* A year of blessings: a pinned, sideways walk through the calendar */
 const yr=$('.year')
 if(yr&&wide()){
  yr.classList.add('pinned')
  const track=yr.querySelector('.yearTrack'),envs=Array.from(yr.querySelectorAll('.env:not(.envEnd)')),out=yr.querySelector('.yearTotal output'),count=yr.querySelector('.yearCount'),bar=yr.querySelector('.yearProgress i')
  const dist=()=>Math.max(0,track.scrollWidth-yr.clientWidth+track.offsetLeft)
  const opened=new Set()
  const recount=()=>{let t=0;opened.forEach(i=>t+=+envs[i].dataset.amt);tally(out,t);count.textContent=opened.size}
  out.textContent=cash(0);count.textContent=0;bar.style.transform='scaleX(0)'
  const walk=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:yr,pin:true,start:'top top',end:()=>'+='+dist(),scrub:.7,invalidateOnRefresh:true,onUpdate:s=>bar.style.transform='scaleX('+s.progress+')'}})
  walk.to(track,{x:()=>-dist()},0).to(yr.querySelector('.yearBack'),{x:()=>-dist()*.45},0)
  envs.forEach((env,i)=>{
   gsap.fromTo(env.querySelector('.envPaper'),{yPercent:8},{yPercent:-58,ease:'power2.out',scrollTrigger:{containerAnimation:walk,trigger:env,start:'left 82%',end:'left 40%',scrub:true}})
   gsap.fromTo(env.querySelector('.envBody'),{rotation:i%2?5:-5},{rotation:i%2?-2:2,ease:'none',scrollTrigger:{containerAnimation:walk,trigger:env,start:'left right',end:'right left',scrub:true}})
   ScrollTrigger.create({containerAnimation:walk,trigger:env,start:'left 58%',onEnter:()=>{opened.add(i);recount()},onLeaveBack:()=>{opened.delete(i);recount()}})
  })
 }

 /* Handover: pinned, the years pass as you scroll */
 const tlEl=$('.timeline')
 if(tlEl&&wide()){
  tlEl.classList.add('pinned')
  let last=6
  ScrollTrigger.create({trigger:tlEl,pin:true,start:'top top',end:'+=130%',onUpdate:s=>{
   const age=Math.round(6+12*s.progress)
   if(!ageManual&&last!==age){last=age;updateAge(age)}
  }})
  gsap.fromTo('.bigAge',{yPercent:-12},{yPercent:22,ease:'none',scrollTrigger:{trigger:tlEl,start:'top top',end:'+=130%',scrub:.5}})
  gsap.fromTo('.portrait',{scale:.94},{scale:1.02,ease:'none',scrollTrigger:{trigger:tlEl,start:'top top',end:'+=130%',scrub:.5}})
 }

 /* Follow one blessing: receipt, passbook, split, lock */
 const fol=$('.follow')
 if(fol&&innerWidth>960){
  fol.classList.add('pinned')
  const st=fol.querySelector('.followStage'),lis=Array.from(fol.querySelectorAll('.followSteps li'))
  const rc=st.querySelector('.receipt'),pb=st.querySelector('.passbook'),sp=st.querySelector('.split'),va=st.querySelector('.vault'),slabs=sp.querySelectorAll('.slab'),num=va.querySelector('.dialNum')
  const dial={v:0}
  const marksAt=[]
  const story=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:fol.querySelector('.followPin'),pin:true,start:'top top',end:'+=340%',scrub:.6},onUpdate:()=>{
   const t=story.time();let k=0;marksAt.forEach((m,j)=>{if(t>=m)k=j})
   lis.forEach((l,j)=>l.classList.toggle('on',j===k))
  }})
  gsap.set([pb,sp,va],{autoAlpha:0})
  marksAt.push(0)
  story.fromTo(rc,{clipPath:'inset(0% 0% 100% 0%)',y:-30},{clipPath:'inset(0% 0% 0% 0%)',y:0,duration:1.1,ease:'none'})
   .to({},{duration:.5})
   .to(rc,{scale:.55,y:-140,x:-60,rotation:-10,autoAlpha:0,duration:.7})
  marksAt.push(story.duration()-.4)
  story.fromTo(pb,{autoAlpha:0,y:90,rotation:5},{autoAlpha:1,y:0,rotation:-2,duration:.7},'<.25')
   .fromTo(pb.querySelector('.hl'),{'--hl':'0%'},{'--hl':'100%',duration:.6,ease:'none'})
   .fromTo(pb.querySelector('.stamp'),{scale:2.6,autoAlpha:0,rotation:-50},{scale:1,autoAlpha:.92,rotation:-12,duration:.4,ease:'back.out(2)'})
   .to({},{duration:.5})
   .to(pb,{autoAlpha:0,scale:.86,y:-70,duration:.6})
  marksAt.push(story.duration()-.3)
  story.set(sp,{autoAlpha:1},'<.2')
   .fromTo(slabs,{x:i=>[210,0,-210][i],y:40,scale:.45,autoAlpha:0,rotation:i=>[-14,0,14][i]},{x:0,y:i=>[16,-18,16][i],scale:1,autoAlpha:1,rotation:i=>[-5,0,5][i],duration:.9,stagger:.1,ease:'back.out(1.3)'},'<')
   .to({},{duration:.5})
   .to(slabs,{x:i=>[210,0,-210][i],y:80,scale:.25,autoAlpha:0,duration:.6,stagger:.05,ease:'power3.in'})
  marksAt.push(story.duration()-.2)
  story.fromTo(va,{autoAlpha:0,y:70,scale:.9},{autoAlpha:1,y:0,scale:1,duration:.6},'<.35')
   .fromTo(va.querySelector('.shackle'),{y:-40},{y:0,duration:.45,ease:'power4.in'})
   .fromTo(dial,{v:0},{v:18,duration:.7,ease:'power2.out',onUpdate:()=>num.textContent=Math.round(dial.v)},'<.1')
   .to({},{duration:.6})
 }
 for(const li of all('.never li')){
  const p=li.querySelector('path')
  gsap.fromTo(p,{strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:li,start:'top 82%',end:'top 50%',scrub:.5}})
  gsap.fromTo(li.querySelector('span'),{opacity:1},{opacity:.6,ease:'none',scrollTrigger:{trigger:li,start:'top 70%',end:'top 50%',scrub:.5}})
 }
 })
 if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh())
}

function setMotion(state){
 motion=state
 try{sessionStorage.setItem('w-motion',motion?'on':'off')}catch{}
 animate()
}
$('#motion').onclick=()=>setMotion(!motion)
reduced.onchange=e=>setMotion(!e.matches)
animate()
let width=innerWidth
addEventListener('resize',()=>{if((width>760)!==(innerWidth>760)||(width>960)!==(innerWidth>960)){width=innerWidth;animate()}width=innerWidth})

/* Page openers follow the pointer a little */
for(const lead of all('.lead')){
 const items=Array.from(lead.querySelectorAll('.la')).map(el=>({d:+el.dataset.depth||1,x:gsap.quickTo(el,'x',{duration:.8,ease:'power3'})}))
 lead.onpointermove=e=>{if(!motion||e.pointerType!=='mouse')return;const r=lead.getBoundingClientRect(),dx=(e.clientX-r.x)/r.width-.5;items.forEach(o=>o.x(dx*-40*o.d))}
}
for(const el of all('.btn,.styles button')){
 el.onpointermove=e=>{if(!motion||e.pointerType!=='mouse')return
 const r=el.getBoundingClientRect()
 gsap.to(el,{x:(e.clientX-r.x-r.width/2)*.08,y:(e.clientY-r.y-r.height/2)*.15,duration:.3,overwrite:'auto'})}
 el.onpointerleave=()=>gsap.to(el,{x:0,y:0,duration:motion?.55:0,ease:'elastic.out(1,.55)'})
}
for(const el of all('.brand'))el.onpointerenter=()=>{if(motion)gsap.fromTo(el.querySelector('svg'),{rotationY:0},{rotationY:360,duration:.72,ease:'power3.inOut',overwrite:true})}
})()
