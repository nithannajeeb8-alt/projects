(()=>{
const rep=s=>Array(6).fill(s).join(' / ');
// font, paper, ink, accent, reveal, section order, headings (about,work,skills,services,journey,contact), cover
const T={
signal:['signal','#fff','#111','#d7261e','wipe','wsavjc',['On air','Now showing','Frequencies','We broadcast','Tape archive','Tune in'],c=>`<div class="tk"><p>${rep(c.N)}</p></div>${c.H}<div class="tk rv"><p>${rep(c.R)}</p></div>`],
plan:['plan','#f6f9ff','#10337c','#2f64d6','blinds','awvsjc',['Design intent','Drawing set','Materials','Scope of work','Revisions','Site visit'],c=>`<p class="dim">Sheet A1</p>${c.H}<dl><dt>Drawn by<dd>${c.N}<dt>Role<dd>${c.R}<dt>Site<dd>${c.L}</dl>`],
bold:['bold','#fff','#0b0b0b','#ff4a00','rise','wvsajc',['The contender','Main events','Arsenal','Undercard','Record','Challenge me'],c=>`${c.H}<p class="slab">${c.R}</p>`],
brief:['brief','#fff','#1d1b16','#a8231b','curtain','awjvsc',['Subject profile','Evidence','Known skills','Assignments','History','Report to'],c=>`<div class="fold"><i>Open to work</i>${c.H}<p>${c.R}</p></div>`],
paper:['paper','#fffdf8','#24304a','#24304a','unfold','awjvsc',['About me','Things I made','What I’m good at','How I can help','Where I’ve been','Write back'],c=>`<p class="dear">Dear visitor,</p>${c.H}<p class="sign">Yours, ${c.N}</p>`],
sprint:['sprint','#fff','#08111f','#0057ff','skew','wsjavc',['Athlete','Laps','Training','Events','Splits','Finish line'],c=>`<div class="bib"><p>${c.N}</p>${c.H}<p>${c.R}</p></div>`],
muse:['muse','#fff8fa','#42172f','#a82c68','iris','awsvjc',['Prologue','The acts','Talents','Commissions','Past seasons','Stage door'],c=>`<div class="arch"><p>${c.N} presents</p>${c.H}<p>${c.R}</p></div>`],
syntax:['syntax','#fbfdfc','#10261c','#087a46','type','aswvjc',['// readme','// projects','// stack','// services','// changelog','// contact'],c=>`<code>const designer = “${c.N}”;</code>${c.H}<code>// ${c.R}</code>`],
edition:['edition','#fff','#0d0d0d','#0d0d0d','unfold','awvsjc',['Profile','Front page stories','Index','Classifieds','Archive','Letters to the editor'],c=>`<p class="mast">The ${c.N} Times</p><p class="date"><span>${c.R}</span><span>${c.L}</span></p>${c.H}`],
split:['split','#fff','#1b0e0c','#5a1712','wipe','awsvjc',['One side','Selected work','Both hands','The other side','Timeline','Meet halfway'],c=>`${c.H}<p>${c.N}</p><p>${c.R}</p>`],
velvet:['velvet','#fff','#350a16','#7a1230','curtain','awvsjc',['The story','Features','Cast of skills','Production','Earlier reels','After the credits'],c=>`<p>A portfolio by</p>${c.H}<p class="star">${c.R}</p>`],
echo:['echo','#fff','#17123d','#5a43e6','blur','wasvjc',['Source','Reverberations','Range','Signals','Traces','Call back'],c=>`${c.H}<p>${c.R}</p>`],
cloister:['cloister','#fbf8ef','#221b10','#8a2418','iris','ajwsvc',['Of the maker','The works','Crafts','Offices','Chronicle','Send word'],c=>`<div class="frame"><p>${c.R}</p>${c.H}<p>✦</p></div>`],
phase:['form','#fff','#0d242b','#007987','rise','avwsjc',['New moon','Waxing work','Elements','Cycles','Past phases','Full circle'],c=>`<div class="orb">${c.H}</div><p>${c.R}</p>`],
margin:['memo','#fff','#2a1a1d','#57101c','type','awsjvc',['Note to self','Sketchbook','Scribbles','Can do','Dog-eared pages','Pass me a note'],c=>`${c.H}<p class="memo">${c.R}</p>`]};
window.activatePortfolioMotion=()=>({disconnect(){}});
window.portfolio=function(p,full=false,mini=false){
let k=getT(p.template).id;if(!T[k])k='paper';
const [f,bg,ink,ac,fx,order,titles,cover]=T[k],u='pf-'+slugify(p.slug||'sample')+'-';
const [a,b]=coverWords(p).map(esc),N=esc(p.name||'Your Name'),R=esc(p.role||'Your professional title');
const rows=v=>listLines(v).map(r=>r.split('|').map(x=>esc(x.trim())));
const pj=listLines(p.projects).map(r=>r.split('|').map(x=>x.trim())),sk=String(p.skills||'').split(/[,\n]/).map(x=>esc(x.trim())).filter(Boolean);
const list=r=>r.map(([t,...d])=>`<div class="row"><h3>${t}</h3><p>${d.join(', ')}</p></div>`).join('');
const links=(p.email?`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`:'')+link(p.resume,'Résumé')+link(p.linkedin,'LinkedIn')+link(p.website,'Website');
const body={a:p.bio||p.tagline?`<p class="lead">${esc(p.tagline)}</p><p class="bio">${esc(p.bio)}</p>`:'',
w:pj.length?`<div class="list">${pj.map(([t,r,pr,o,url])=>`<article><h3>${esc(t||'Project')}</h3><b>${esc(r||'')}</b><p>${esc(pr||'')}</p><p>${esc(o||'')}</p>${link(url,'View project')}</article>`).join('')}</div>`:'',
s:sk.length?`<ul>${sk.map(x=>`<li>${x}</li>`).join('')}</ul>`:'',v:list(rows(p.services)),
j:list([...rows(p.experience),...rows(p.education),...rows(p.awards)]),c:links?`<div class="links">${links}</div>`:''};
const id={a:'about',w:'work',s:'skills',v:'services',j:'journey',c:'contact'};
const nav=[...'awc'].filter(x=>body[x]).map(x=>`<a data-port-anchor href="#${u+id[x]}">${id[x]}</a>`).join('');
const H=`<h1 class="headline"><span class="line main"><span>${a}</span></span> <span class="line note"><span>${b}</span></span></h1>`;
let h=`<header class="cover"><div class="tb"><span>${N}</span><nav>${nav}</nav></div><div class="tc">${cover({H,N,R,L:esc(p.location)})}</div></header>`;
if(!mini)h+=[...order].map(x=>body[x]?`<section id="${u+id[x]}" class="ts s-${x}"><h2>${titles['awsvjc'.indexOf(x)]}</h2>${body[x]}</section>`:'').join('');
return `<div class="nf ty k-${k} fx-${fx}" style="--f:F${f};--bg:${bg};--ink:${ink};--ac:${ac}">${h}</div>`};
route();
})();
