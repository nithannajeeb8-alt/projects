(()=>{
// font, paper, ink, accent, cover, work layout, section reveal
const T={signal:['signal','#fff','#111','#d7261e','stack','stick','wipe'],plan:['plan','#f7faff','#123a8c','#123a8c','grid','rows','blinds'],bold:['bold','#fff','#0d0d0d','#ff4d00','edge','rail','rise'],brief:['brief','#fff','#161616','#e9d8a6','folder','rows','curtain'],paper:['signature','#fffdf8','#222','#5a1018','folder','stick','curtain'],sprint:['sprint','#fff','#101820','#0057ff','edge','rail','wipe'],muse:['brush','#fff','#3b1c32','#a0336b','ring','zig','iris'],syntax:['syntax','#fbfffb','#102a1c','#0f7a4a','grid','rows','blinds'],edition:['edition','#fff','#111','#111','stack','zig','curtain'],split:['split','#fff','#1b120f','#5a1a14','split','stick','wipe'],velvet:['signature','#fff','#2b0a10','#6b1220','split','zig','iris'],echo:['echo','#fff','#171436','#5b47e0','stack','rail','rise'],cloister:['cloister','#fdfbf5','#1d1a12','#6d5415','ring','stick','iris'],phase:['form','#fff','#10232b','#007f8b','edge','zig','blinds'],margin:['memo','#fff','#202020','#c2185b','grid','stick','rise']};
window.activatePortfolioMotion=()=>({disconnect(){}});
window.portfolio=function(p,full=false,mini=false){
const k=getT(p.template).id,[f,bg,ink,ac,cv,wk,fx]=T[k]||T.paper,u='pf-'+slugify(p.slug||'sample')+'-';
const [a,b]=coverWords(p).map(esc),name=esc(p.name||'Your Name'),role=esc(p.role||'Your professional title');
const rows=v=>listLines(v).map(r=>r.split('|').map(x=>esc(x.trim())));
const pj=listLines(p.projects).map(r=>r.split('|').map(x=>x.trim())),sk=String(p.skills||'').split(/[,\n]/).map(x=>esc(x.trim())).filter(Boolean),sv=rows(p.services);
const cvr=[...rows(p.experience),...rows(p.education),...rows(p.awards)];
const mail=p.email?`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`:'';
const links=mail+link(p.resume,'Résumé')+link(p.linkedin,'LinkedIn')+link(p.website,'Website');
const sec=(id,cls,title,body)=>body?`<section id="${u+id}" class="ts ${cls}"><h2>${title}</h2>${body}</section>`:'';
const nav=[['about','About',p.bio||p.tagline],['work','Work',pj.length],['contact','Contact',links]].filter(x=>x[2]).map(x=>`<a data-port-anchor href="#${u+x[0]}">${x[1]}</a>`).join('');
const ring=cv==='ring'?`<svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><path id="${u}o" fill="none" d="M100 20a80 80 0 1 1-.1 0"/><text><textPath href="#${u}o" textLength="495">${name} · ${role} ·</textPath></text></svg>`:'';
let h=`<header class="cover tc c-${cv}"><div class="tb"><span>${name}</span><nav>${nav}</nav></div>${ring}<h1 class="headline"><span class="line main"><span>${a}</span></span> <span class="line note"><span>${b}</span></span></h1><div class="tb"><span>${role}</span><span>${esc(p.location)}</span></div></header>`;
if(!mini)h+=sec('about','say flip',esc(p.tagline)||'Hello',p.bio?`<p>${esc(p.bio)}</p>`:'')
+sec('work','work w-'+wk,'Selected work',pj.length?`<div class="list">${pj.map(([t,r,pr,o,url],i)=>`<article style="--i:${i}"><h3>${esc(t||'Project')}</h3><div><b>${esc(r||'')}</b><p>${esc(pr||'')}</p><p>${esc(o||'')}</p>${link(url,'View project')}</div></article>`).join('')}</div>`:'')
+sec('skills','run flip','Skills',sk.length?`<div class="mq">${[0,1].map(()=>`<p>${sk.join(' / ')}</p>`).join('')}</div>`:'')
+sec('services','rows','Services',sv.map(([t,d])=>`<div><h3>${t}</h3><p>${d||''}</p></div>`).join(''))
+sec('journey','rows','The journey',cvr.map(([t,...d])=>`<div><h3>${t}</h3><p>${d.join(', ')}</p></div>`).join(''))
+sec('contact','end flip','Say hello',links?`<div class="links">${links}</div>`:'');
return `<div class="nf ty fx-${fx}" style="--f:F${f};--bg:${bg};--ink:${ink};--ac:${ac}">${h}</div>`};
route();
})();
