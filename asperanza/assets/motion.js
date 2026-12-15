(()=>{
const one=(s,el=document)=>el.querySelector(s),all=(s,el=document)=>[...el.querySelectorAll(s)],quiet=matchMedia('(prefers-reduced-motion: reduce)'),ease='cubic-bezier(.2,.75,.25,1)';
const blocked=()=>document.hidden||document.body.classList.contains('menu-open')||one('dialog[open]');
function once(nodes,play){
 if(quiet.matches)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(!quiet.matches)play(e.target)}}),{rootMargin:'0px 0px -4% 0px'});
 nodes.forEach(n=>io.observe(n))
}
if(document.body.dataset.page!=='0'){
 once(all('main h1,main h2,main .meta,main .heading p,.cover>div>p,.cover .actions,.intro .hint,.intro .search,.contact-details,.contact-shortcuts,.route a,#guide details,.detail-notes,.thanks-note,.album figcaption,.focus-intro p,.reel-cover,main .cover figure,.album .shot,.focus-frame'),el=>{
 const heading=el.matches('h1,h2'),photo=el.matches('figure,.shot,.focus-frame,.reel-cover');
 const start=heading?{clipPath:'inset(-15% -5% 100% -5%)',translate:'0 .12em',opacity:.1}:photo?{clipPath:'inset(7% 0 7% 0 round 12px)',opacity:.55}:{opacity:0,translate:'0 15px'};
 el.animate([start,{opacity:1,translate:'0 0',clipPath:'inset(-15% -5% -15% -5%)'}],{duration:heading?720:620,delay:el.matches('p,.actions')?70:0,easing:ease,fill:'backwards'})
 })
}
const list=one('#profiles');
if(list){
 const box=document.createElement('div');box.className='flow profile-stream';box.tabIndex=0;box.setAttribute('aria-label','Entrepreneur profiles');list.before(box);box.append(list);list.classList.add('flow-track')
}
for(const row of all('.flow')){
 const track=one('.flow-track',row),cards=[...track.children],directory=track===list;
 let playing=false,busy=false,ready=false,paused=0,drag=null,cycle=0,raf=0,t=0,pos=0,ignore=false,hot=false;
 const touch=()=>paused=performance.now()+2600;
 function layout(){
  all('[data-copy]',track).forEach(c=>c.remove());
  row.scrollLeft=pos=0;cycle=0;
  if(quiet.matches||cards.some(c=>c.hidden)||!cards.length)return;
  const count=Math.ceil(row.clientWidth/Math.max(1,track.scrollWidth))+1;
  for(let n=0;n<count;n++)cards.forEach((card,j)=>{
   const clone=card.cloneNode(true);clone.dataset.copy=j;clone.setAttribute('aria-hidden','true');clone.removeAttribute('id');
   all('[id]',clone).forEach(x=>x.removeAttribute('id'));all('a,button',clone).forEach(x=>x.tabIndex=-1);
   if(directory)one('button',clone).onclick=()=>{one('button',card).click()};
   track.append(clone)
  })
  cycle=track.children[cards.length].getBoundingClientRect().left-cards[0].getBoundingClientRect().left;
 }
 function step(now){
  raf=0;const dt=t?Math.min(45,now-t):0;t=now;
  if(playing&&ready&&cycle&&!hot&&!drag&&!busy&&now>paused&&!blocked()&&!quiet.matches&&!row.matches(':focus-visible')&&!one(':focus-visible',row)){
   if(Math.abs(row.scrollLeft-pos)>1.2)pos=row.scrollLeft;
   pos=(pos+dt*(row.closest('#faculty')?-.029:.036)+cycle)%cycle;
   row.scrollLeft=pos;
   track.style.translate=(row.scrollLeft-pos)+'px 0'
  }else{pos=row.scrollLeft;track.style.translate='none'}
  if(playing&&cycle&&!quiet.matches)raf=requestAnimationFrame(step)
 }
 function run(){if(!raf&&playing&&cycle&&!quiet.matches){t=0;raf=requestAnimationFrame(step)}}
 function reset(){layout();run()}
 new ResizeObserver(reset).observe(row);quiet.addEventListener('change',reset);
 if(directory){one('#search').addEventListener('input',reset);window.addEventListener('profiles:updated',reset)}
 new IntersectionObserver(es=>{playing=es[0].isIntersecting;if(!playing&&raf){cancelAnimationFrame(raf);raf=0}run()}).observe(row);
 layout();ready=quiet.matches;
 once([row],async()=>{
  const edge=row.getBoundingClientRect(),visible=[...track.children].filter(x=>!x.hidden&&x.getBoundingClientRect().left<edge.right&&x.getBoundingClientRect().right>edge.left).reverse();
  const moves=visible.map((x,j)=>x.animate([{translate:(edge.left-x.getBoundingClientRect().right-22)+'px 0',opacity:.3},{translate:'0 0',opacity:1}],{duration:780,delay:65*j,fill:'backwards',easing:'cubic-bezier(.19,.77,.21,1)'}).finished);
  await Promise.allSettled(moves);ready=true;run()
 });
 quiet.addEventListener('change',()=>ready=true);
 row.addEventListener('pointerenter',e=>hot=e.pointerType==='mouse');
 row.addEventListener('pointerleave',()=>hot=false);
 row.addEventListener('wheel',touch,{passive:true});row.addEventListener('keydown',touch);
 row.addEventListener('dragstart',e=>e.preventDefault());
 row.addEventListener('pointerdown',e=>{touch();ignore=false;busy=true;if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,left:row.scrollLeft}});
 row.addEventListener('pointermove',e=>{if(!drag)return;let delta=drag.x-e.clientX;if(Math.abs(delta)>5){ignore=true;row.setPointerCapture(e.pointerId);row.scrollLeft=drag.left+delta}});
 row.addEventListener('click',e=>{if(ignore&&e.detail){e.preventDefault();e.stopPropagation();ignore=false}},true);
 const stop=()=>{if(busy)touch();busy=false;drag=null};
 for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,stop);
 row.addEventListener('touchend',touch,{passive:true});
}
const shots=all('.shot');
if(!shots.length)return;
const cover=shots[0],caption=one('.cover figcaption strong'),number=one('.cover figcaption span');
const slides=shots.map(x=>({img:one('img',x).cloneNode(),title:one('figcaption',x.closest('figure')).firstElementChild.textContent}));
let current=0,requested=0,serial=0,openIndex=0,visible=false,timer,hover=false;
const mod=n=>(n+slides.length)%slides.length;
const viewer=document.createElement('dialog');viewer.className='az-lightbox';viewer.setAttribute('aria-label','Photographs');viewer.innerHTML='<img alt=""><p aria-live="polite"></p><form method="dialog"><button aria-label="Close photograph">×</button></form>';document.body.append(viewer);
function display(i){
 openIndex=mod(i);const s=slides[openIndex],img=s.img.cloneNode();img.loading='eager';img.sizes='92vw';one('img',viewer).replaceWith(img);one('p',viewer).textContent=(openIndex+1)+' / '+slides.length+'   ·   '+s.title;
 if(!viewer.open)viewer.showModal()
}
function schedule(){
 clearTimeout(timer);
 if(visible&&!quiet.matches&&!hover&&!cover.matches(':focus-visible')&&!blocked())timer=setTimeout(()=>change(1),5100)
}
async function change(delta){
 clearTimeout(timer);const id=++serial;requested=mod(requested+delta);
 const item=slides[requested],next=item.img.cloneNode();next.loading='eager';next.classList.add('alt-highlight');next.sizes='(max-width:760px) 94vw, 54vw';
 try{await next.decode()}catch{if(id===serial)schedule();return}
 if(id!==serial)return;
 const old=one('img:not(.alt-highlight)',cover);one('.alt-highlight',cover)?.remove();cover.append(next);
 if(!quiet.matches){await next.animate([{opacity:0},{opacity:1}],{duration:440,easing:ease}).finished.catch(()=>{})}
 if(id!==serial){next.remove();return}
 old.remove();next.classList.remove('alt-highlight');current=requested;caption.textContent=item.title;number.textContent=(current+1)+' / '+slides.length;cover.setAttribute('aria-label','View photograph · '+item.img.alt);schedule()
}
function gestures(el,fn){
 let start,skip=false;
 el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];skip=false;clearTimeout(timer);if(el===cover&&e.pointerType==='mouse')el.setPointerCapture(e.pointerId)});
 el.addEventListener('dragstart',e=>e.preventDefault());
 el.addEventListener('pointercancel',()=>{start=null;schedule()});
 el.addEventListener('pointerup',e=>{if(!start)return;let dx=start[0]-e.clientX,dy=start[1]-e.clientY;start=null;if(Math.abs(dx)>38&&Math.abs(dx)>1.4*Math.abs(dy)){skip=true;fn(Math.sign(dx))}else schedule()});
 el.addEventListener('click',e=>{if(skip){skip=false;e.stopImmediatePropagation()}},true);
 el.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();fn(e.key==='ArrowRight'?1:-1)}})
}
gestures(cover,change);gestures(viewer,d=>display(openIndex+d));
viewer.onclick=e=>{if(e.target===viewer||e.target.tagName==='IMG')viewer.close()};viewer.onclose=schedule;
shots.forEach((s,i)=>{s.onclick=()=>display(i||current);s.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();s.click()}}});
cover.onpointerenter=e=>{hover=e.pointerType==='mouse';schedule()};cover.onpointerleave=()=>{hover=false;schedule()};cover.onfocus=schedule;cover.onblur=()=>queueMicrotask(schedule);
new IntersectionObserver(es=>{visible=es[0].isIntersecting;schedule()},{threshold:.25}).observe(cover);
quiet.addEventListener('change',schedule);document.addEventListener('visibilitychange',schedule);document.addEventListener('asperanza:menu',schedule)
})();
