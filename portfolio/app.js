'use strict';
const templates=[
{id:'studio',name:'Studio',cat:'Designer',style:'Burgundy folio',price:50,desc:'Art direction, editorial design and visual identities.',sample:'Alex Morgan',role:'Brand & editorial designer',tag:'Form, feeling, and the space between.',place:'London, UK',bio:'I shape thoughtful visual identities for cultural spaces, architecture and independent publishers. My work brings type, image and narrative together.',skills:'Art direction, Brand systems, Typography, Editorial design',work:[['Field Notes','Editorial design','A visual language for an architecture journal','Built an editorial grid and cover system','architecture.jpg'],['Still / Form','Brand identity','A monochrome concept for a design exhibition','Developed a flexible type-led identity','mist.jpg']],experience:'Independent brand designer | Morgan Studio | 2024–present | Identity and editorial systems',education:'BA Visual Communication | Design studies | 2023'},
{id:'mono',name:'Terminal',cat:'Developer',style:'Phosphor terminal',price:100,desc:'A technical portfolio with a project-led terminal aesthetic.',sample:'Jordan Lee',role:'Full-stack developer',tag:'Building useful things for the web.',place:'Bengaluru, India',bio:'I build accessible, reliable web applications that turn complicated workflows into clear interfaces. I enjoy working across the stack, from APIs to polished frontends.',skills:'TypeScript, React, Node.js, SQL, Accessibility',work:[['Pulse dashboard','Full-stack development','Built a responsive dashboard with a mock analytics API','Created reusable components and a documented API',''],['Open notes','Frontend engineering','Designed an offline-first note-taking prototype','Implemented search and local persistence','']],experience:'Web developer | Independent projects | 2024–present | Application development and testing',education:'BSc Computer Science | Project-based studies | 2024'},
{id:'brief',name:'Brief',cat:'Student',style:'Cobalt dossier',price:50,desc:'A structured academic profile with evidence of practical work.',sample:'Avery James',role:'Commerce & finance student',tag:'Curiosity, numbers, and better decisions.',place:'Kochi, India',bio:'A commerce student interested in financial literacy, research and business analytics. I enjoy translating data into practical insights and collaborating on campus initiatives.',skills:'Excel, Financial analysis, Research, Presentation, Teamwork',work:[['Campus spending study','Research lead','Designed a student spending survey and organized responses','Produced an illustrative analysis and presentation',''],['Financial literacy drive','Volunteer coordinator','Planned an educational activity for students','Prepared learning material and coordinated the team','']],experience:'Student volunteer | Campus commerce initiative | 2026 | Research and event coordination',education:'Bachelor of Commerce | Undergraduate studies | 2024–2027'},
{id:'frame',name:'Frame',cat:'Photographer',style:'Silver gelatin',price:100,desc:'Immersive photographic essays with a quiet editorial rhythm.',sample:'Taylor Kim',role:'Landscape & architecture photographer',tag:'A study of light and silence.',place:'Based in Seoul',bio:'My personal work explores atmosphere, architecture and the quiet details of the natural world. I compose photographs around texture, geometry and the changing light.',skills:'Landscape, Architecture, Visual storytelling, Editing',work:[['Above the clouds','Personal photography concept','Explore layered silhouettes and atmosphere','A conceptual landscape series','mountain.jpg'],['Quiet geometry','Architecture photography concept','Observe form, negative space and light','A conceptual urban image study','architecture.jpg'],['Between layers','Personal photo essay','Investigate mist and distant mountain forms','A contemplative visual sequence','mist.jpg']],experience:'Independent photographer | Personal practice | 2024–present | Visual studies and image editing',education:'Photography studies | Independent learning | Ongoing'},
{id:'bold',name:'Impact',cat:'Designer',style:'Acid poster',price:100,desc:'High-energy, image-free typography for creators and art directors.',sample:'Sam Carter',role:'Art director & type enthusiast',tag:'Make it loud. Make it matter.',place:'Melbourne, Australia',bio:'I create expressive visual systems with a focus on type, motion and bold ideas. I believe a strong concept can say more than a wall of imagery.',skills:'Typography, Campaign concepts, Motion direction, Visual identity',work:[['MAKE NOISE','Creative direction','A type-first concept for an independent music event','A flexible set of typographic compositions',''],['GOOD FORM','Identity system','Explored letterforms and a stripped-back visual system','Created a modular poster and campaign concept','']],experience:'Independent art director | Concept practice | 2024–present | Campaign concepts and type systems',education:'Visual design | Creative studies | 2023'},
{id:'quiet',name:'Quiet',cat:'Professional',style:'Botanical practice',price:50,desc:'A refined, confident practice profile for consultants and professionals.',sample:'Morgan Reed',role:'Strategy & research consultant',tag:'Clarity in complex decisions.',place:'Singapore',bio:'I help teams frame questions clearly, make sense of evidence and translate findings into practical next steps. My practice combines research, strategic thinking and thoughtful communication.',skills:'Research synthesis, Business strategy, Facilitation, Reporting',work:[['Market landscape','Research and strategy','Mapped a fictional market and synthesized key signals','Developed an opportunity framework',''],['Operating model','Strategy consultant','Organized a mock workflow analysis and stakeholder needs','Outlined an actionable implementation plan','']],experience:'Independent consultant | Strategy practice | 2024–present | Research and advisory projects',education:'Business administration | Professional studies | 2022'},
{id:'paper',name:'Paper',cat:'Professional',style:'Research journal',price:50,desc:'A precise, white editorial grid for researchers and product professionals.',sample:'Noah Ellis',role:'Product researcher',tag:'Questions first. Clarity follows.',place:'Rotterdam, Netherlands',bio:'I investigate how people use products, then turn observations into clear design recommendations. I care about accessible outcomes and careful documentation.',skills:'Interviews, Usability testing, Research synthesis, Product thinking',work:[['Everyday systems','Research lead','Mapped common tasks through interviews','Presented an illustrative opportunity map',''],['Open interface','Research contributor','Reviewed a prototype for usability barriers','Documented design recommendations','']],experience:'Product researcher | Independent studies | 2024–present',education:'Interaction design | Professional studies | 2023'},
{id:'signal',name:'Signal',cat:'Designer',style:'Vermilion motion',price:100,desc:'Red and ink graphic composition with confident directional movement.',sample:'Maya Chen',role:'Motion & visual designer',tag:'Ideas in motion.',place:'Toronto, Canada',bio:'I explore the connection between visual identity and movement. My practice focuses on bold graphic forms, kinetic systems and memorable campaign concepts.',skills:'Motion graphics, Art direction, Storyboards, Brand identity',work:[['SHIFT / 01','Motion concept','Developed an animated visual direction for a fictional festival','Designed a sequence of typographic compositions',''],['IN TRANSIT','Visual identity','Explored rhythm and directional graphic forms','Built a modular poster concept','']],experience:'Independent motion designer | Concept projects | 2024–present',education:'Graphic design | Creative studies | 2023'}
];
// V13 collection. Each entry supplies a complete demo, never personal draft data.
const collection=[
 ['vesper','Vesper','Gothic','Designer','Elara Vale','Illustrator & book artist','Folklore in ink and glass.','Edinburgh','I illustrate old stories for new readers. My drawings start in the margins of library books, with a pencil and a pocketful of local legends.','Etching, Ink, Bookbinding','Briar & Bone|Cover illustration|A thicket of thorns frames a set of six folk tales.;The Night Garden|Print series|Twelve nocturnal plants, cut by hand into lino.','Commissions|Jacket art and interior illustrations','Printmaker | Lantern Press','Illustration | College of Art','Print fair selection'],
 ['flux','Flux','Cyberpunk','Developer','Ren Ito','Creative technologist','Interfaces after dark.','Tokyo','I prototype interactive environments for performance and play. My favourite tools let a single gesture change an entire room.','WebGL, GLSL, TouchDesigner','Night Drive|Graphics|A city rendered from a changing audio spectrum.;Echo Grid|Interaction|A floor projection that traces visitors’ footsteps.','Live visuals|Real-time graphics for shows','Graphics engineer | Loop Lab','Computing | Media studies','Demo showcase finalist'],
 ['tide','Tide','Japanese woodblock','Photographer','Hana Mori','Coastal photographer','Between sea and sky.','Kamakura','I walk the same stretch of coast every month. Photographs of the shifting water and the people who work beside it gradually become a record of change.','Film, Documentary, Darkroom','Before sunrise|35 mm|A winter spent with the crews of three fishing boats.;Salt lines|Field journal|Low tide reveals the shape of a working harbour.','Assignments|Photo essays and location studies','Freelance photographer | Coast Journal','Visual arts | Photography','Coastal arts residency'],
 ['opal','Opal','Art Deco','Professional','Iris Bell','Interior architect','Rooms with a sense of occasion.','Paris','I work with hotel owners and restaurateurs to bring old buildings back into use, often starting with a single detail worth preserving.','Lighting, Interiors, Finishes','Salon Doré|Hospitality|A former reading room became a small neighbourhood bar.;Villa Iris|Residential|Brass and oak joinery for a courtyard apartment.','Consultations|Material palettes and lighting plans','Interior lead | Maison I','Interior architecture | Design school','Hospitality design shortlist'],
 ['memo','Memo','Handmade sketchbook','Student','Mila Ray','Design student','Things I make between classes.','Pune','My sketchbook is full of people waiting at bus stops, ideas for posters and tiny experiments with paper. These are the ones that grew into projects.','Collage, Print, Illustration','Campus creatures|Zine|A folded field guide to the animals living around campus.;One more chair|Poster|A hand-lettered invitation for the student theatre.','Collaboration|Student publications and posters','Art editor | Student magazine','Visual communication | Year two','Campus poster prize'],
 ['form','Form','Bauhaus','Designer','Otto Klein','Graphic designer','Colour. Type. Structure.','Berlin','My practice moves between printed matter and public spaces. I use simple shapes to build visual identities that work at different scales.','Signage, Typography, Identity','City blocks|Wayfinding|A shape system for four public squares.;Interval|Print|Twelve concert programmes on one modular grid.','Design systems|Identity and environmental graphics','Designer | Form Office','Communication design | BA','Design annual selection'],
 ['groove','Groove','Retro vinyl','Professional','Leo Hart','Music producer','Warm sounds on tape.','Bristol','I produce records in a converted garage with a small collection of analogue gear. I also write music for short films and radio.','Production, Mixing, Scoring','Side Street|EP production|Five songs tracked live with a four-piece band.;Late train|Original score|A piano motif follows the night shift home.','Sessions|Recording and mixing for independent artists','Producer | Round Room','Audio production | Diploma','Local radio pick'],
 ['plan','Plan','Architectural blueprint','Student','Dev Shah','Architecture student','Drawings for everyday life.','Mumbai','I study the shared spaces between buildings. My models explore how simple changes to shade and circulation can make a street easier to use.','CAD, Model making, Site surveys','Courtyard 06|Housing|A shared shaded court connects six homes.;Rain room|Pavilion|A roof that turns monsoon runoff into a public fountain.','Practice|Measured drawings and scale models','Intern | Civic Workshop','Bachelor of Architecture | Year four','Student model exhibition'],
 ['pop','Bubble','Y2K candy','Designer','Zoe Lin','3D artist','Tiny worlds, big feelings.','Taipei','I make soft, playful objects for screens and packaging, usually starting with a quick clay model before moving into 3D.','Blender, Materials, Packaging','Jelly Beans|Product art|A collection of translucent keycaps in fruit colours.;Cloud Club|Characters|A family of soft mascots for a sticker pack.','Custom work|3D product illustrations and mascots','Freelance artist | Toy projects','Digital design | BA','Sticker festival selection'],
 ['bare','Bare','Minimal résumé','Developer','Ada West','Software engineer','Tools for people who write.','London','I build text editors and publishing tools. I care about fast keyboards, readable documentation and software that stays useful without a connection.','Rust, TypeScript, Accessibility','Draft|Editor|An offline notebook with full keyboard navigation.;Margin|Library|A small parser for annotations in plain text.','Availability|Developer tools and accessibility reviews','Engineer | Small Text','Computer science | BSc','Open source contributor grant']
];
templates.push(...collection.map(([id,name,style,cat,sample,role,tag,place,bio,skills,items,services,experience,education,awards])=>({
 id,name,style,cat,sample,role,tag,place,bio,skills,services,experience,education,awards,price:50,fresh:true,
 desc:role+' '+style,work:items.split(';').map(row=>row.split('|'))
})));

const key='foliohome.v1';const $=s=>document.querySelector(s);const app=$('#app');const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const slugify=v=>String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50);
let data;try{data=JSON.parse(localStorage.getItem(key))||{}}catch{data={}}if(!Array.isArray(data.creations))data.creations=[];if(!data.settings)data.settings={name:'',email:'',domain:'foliohome.in',renewal:true};let filter='All',query='',sort='recommended',editor=null,toastTimer,focusBefore;
function applyTheme(){document.documentElement.dataset.theme=data.settings.theme==='light'?'light':'dark'}applyTheme();
const getT=id=>templates.find(t=>t.id===id)||templates[0];const storage=()=>{try{localStorage.setItem(key,JSON.stringify(data));return true}catch{toast('Storage is full or unavailable. Export a backup before continuing.');return false}};function toast(txt){$('#toast').textContent=txt;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
const searchIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>';
const icons={home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',creations:'M4 4h16v16H4z M4 9h16 M9 9v11',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',new:'M12 5v14M5 12h14',preview:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',edit:'M4 20l4-1 12-12-4-4L4 15z M14 5l4 4',delete:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7',export:'M12 3v12m-4-4 4 4 4-4 M4 16v5h16v-5',desktop:'M3 4h18v12H3z M8 21h8m-4-5v5',mobile:'M7 2h10v20H7z M11 18h2',close:'M6 6l12 12M18 6 6 18',view:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'};
const icon=k=>icons[k]?'<svg class="ui-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>':'';
function decorate(root=document){root.querySelectorAll('[data-nav],button[data-action]').forEach(el=>{if(el.querySelector('.ui-icon')||el.classList.contains('feature-preview')||el.classList.contains('thumb')||el.classList.contains('avatar'))return;const k=el.dataset.nav||({use:'new', 'cancel-edit':'close','export-editor':'export','confirm-delete':'delete'}[el.dataset.action]||el.dataset.action);if(!icons[k])return;el.innerHTML=icon(k)+el.innerHTML.replace(/^\s*[＋✕]\s*/,'');if(el.dataset.action==='close'&&el.classList.contains('icon-btn'))el.innerHTML=icon('close')})}
const sampleAssets={'mist.jpg':'https://unsplash.com/ko/@damiendufourphotographie','mountain.jpg':'https://unsplash.com/photos/a-mountain-covered-in-clouds-and-fog-under-a-cloudy-sky-V0QnzTOWU8M','architecture.jpg':'https://unsplash.com/photos/view-of-a-gray-building-wq8q9B_OeU8'};
function demoImage(name,cls='',alt=''){return sampleAssets[name]?'<img class="'+cls+'" src="images/'+name+'" alt="'+esc(alt)+'" loading="lazy">':''}
// Vector marks use a local viewBox so they can be repeated without SVG ID collisions.
function motif(k){
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const stroke=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const paths={
 vesper:()=>'<circle cx="200" cy="200" r="192" stroke="#be9665" stroke-width="2"/>'+repeat(12,i=>`<g transform="rotate(${i*30} 200 200)" stroke="#d0ab78" stroke-width="2"><path fill="#811f36" d="M200 20Q130 99 200 160Q270 99 200 20Z"/><path d="M200 43Q170 88 200 126Q230 88 200 43Z" fill="#240f1a"/><circle cx="200" cy="84" r="9" fill="#f1c894"/><path d="M200 132L180 175H220Z" fill="#c95853"/></g>`)+disk(200,200,44,'#be9665')+disk(200,200,39,'#300f1c')+disk(200,200,22,'#cc4355'),
 flux:()=>disk(205,166,144,'#ff38ac')+repeat(12,i=>box(49,120+i*16,320,2+i*.65,'#110b28'))+repeat(17,i=>{
 const y=76+(i*103)%180;
 return box(i*25,y,26,330-y,'#100c22')+box(i*25,y,2,330-y,'#57ecee')+repeat(4,j=>box(i*25+6,y+7+9*j,11,3,i%2?'#6335e5':'#fe5da4'))
 })+box(0,320,400,80,'#100c22')+repeat(15,i=>stroke('M200 310L'+(i*72-300)+' 407','#8b4aff',1.6))+repeat(6,i=>box(0,321+i*i*3,400,1.5,'#23f3ff')),
 tide:()=>disk(240,134,105,'#ce4c32')+repeat(8,i=>`<path d="M-10 ${170+i*28} q90 -90 205 0 t220 -10 v260h-430Z" fill="#173e51" stroke="#ece3c8" stroke-width="3"/>`)+repeat(4,i=>stroke('M'+(22+i*30)+' '+(92-i*13)+' q14 -7 21 3q5 -14 18 -12','#173e51',3)),
 opal:()=>repeat(15,i=>stroke(`M200 387L${200+185*Math.sin((i-7)*.19)} ${190-170*Math.cos((i-7)*.19)}L200 315Z`,'#dbb677',2))+repeat(5,i=>stroke(`M${70+i*23} 388V${285+i*8}L200 ${154+i*32}L${330-i*23} ${285+i*8}V388`,'#facb80',3)),
 memo:()=>repeat(8,i=>`<ellipse cx="200" cy="99" rx="42" ry="85" transform="rotate(${i*45} 200 200)" stroke="#273990" stroke-width="6" fill="#ffabb9"/>`)+disk(200,200,76,'#ffda45')+disk(177,177,7,'#273990')+disk(222,177,7,'#273990')+stroke('M158 211Q202 264 241 208','#273990',7),
 form:()=>box(0,0,200,200,'#1d3692')+disk(100,100,98,'#f5cc42')+'<path d="M200 0H400V200Z M0 400V200H200Z" fill="#161611"/><path d="M400 200A200 200 0 0 0 200 400H400Z" fill="#da3824"/>'+repeat(6,i=>box(205+i*34,0,12,184-i*34>0?184-i*34:10,'#da3824')),
 groove:()=>disk(200,200,197,'#201913')+repeat(28,i=>`<circle cx="200" cy="200" r="${82+i*4}" fill="none" stroke="#584641"/>`)+disk(200,200,80,'#ffc552')+'<path d="M120 200a80 80 0 0 0 160 0Z" fill="#e74b21"/>'+disk(200,200,12,'#f5e4bd')+disk(200,155,10,'#201913'),
 plan:()=>repeat(8,i=>stroke(`M50 ${140+i*19}l150 -83 150 83-150 83Z`,'#fff',1.5))+stroke('M50 30V330M350 30V330M200 20V390M50 140V274L200 357L350 274V140M25 30H375M25 360H375','#a3dafc',2)+stroke('M50 216L200 133L350 216L200 299Z','#ffdf56',5),
 pop:()=>repeat(7,i=>`<g transform="rotate(${i*51.43} 200 200)"><circle r="69" cx="200" cy="80" fill="#8a6bea"/>${repeat(24,j=>disk(200,80-j*.7,67-j*2.25,'hsl('+(267+j*2)+' 95% '+(70+j)+'%)'))}${disk(178,45,10,'white')}</g>`)+disk(200,200,75,'#9575fb')+repeat(19,i=>disk(200-i,200-i,73-i*3,'hsl(191 98% '+(59+i*2)+'%)'))+disk(172,163,12,'white'),
 bare:()=>repeat(3,i=>box(30+i*116,286-i*80,101,79,'#222'))
 };
 return '<svg aria-hidden="true" viewBox="0 0 400 400">'+paths[k]()+'</svg>';
}
function simplePortfolio(p,t,miniature){
 const k=t.id, uid='pf-'+slugify(p.slug||'sample')+'-',n=esc(p.name||'Your Name');
 const title='<h1>'+n+'</h1>',role='<p class="job">'+esc(p.role||'Your professional title')+'</p>';
 const place=p.location?'<small>'+esc(p.location)+'</small>':'';
 const line=p.tagline?'<p class="statement">'+esc(p.tagline)+'</p>':'';
 const img=(url,alt)=>validLink(url)?'<img alt="'+alt+'" loading="lazy" referrerpolicy="no-referrer" src="'+esc(validLink(url))+'">':'';
 const art='<div class="mark">'+(img(p.photo,n)||motif(k))+'</div>';
 const mail=(p.email?'<a href="mailto:'+esc(p.email)+'">'+esc(p.email)+'</a>':'')+link(p.resume,'Résumé')+link(p.linkedin,'LinkedIn')+link(p.website,'Website');
 const records=listLines(p.projects);
 const go=(key,label)=>'<a data-port-anchor href="#'+uid+key+'">'+label+'</a>';
 const words={
 vesper:['Chapters','The hand behind the work','Craft','Patronage','Chronicle','Send a letter'],
 flux:['Build log','Operator','Stack','Modes','History','Connect'],
 tide:['Photo essays','Field notes','Practice','Assignments','Exhibitions & study','Correspondence'],
 opal:['The collection','Profile','Materials & methods','Enquiries','Credentials','Appointments'],
 memo:['Things I made','A little about me','Pencil case','Let’s collaborate','Scrapbook','Write to me'],
 form:['Projects','Statement','Skills','Services','Background','Contact'],
 groove:['Tracklist','Liner notes','Instruments & skills','Sessions','Credits','Bookings'],
 plan:['Drawings','Design brief','Tools','Scope','Record','Contact'],
 pop:['Playground','Meet the artist','Favourites','Commissions','Milestones','Say hi!'],
 bare:['Selected work','About','Skills','Availability','Experience & study','Contact']
 }[k];
 const num=i=>String(i+1).padStart(2,'0');
 const nav='<nav><strong>'+({vesper:'✧  Folio',flux:'SYS / '+esc(slugify(p.name||'profile')),tide:'Field archive',opal:'◆  Portfolio',memo:'My notebook',form:'● ■ ▲',groove:'Stereo / LP',plan:'A — 01',pop:'✿  Portfolio',bare:'Index'})[k]+'</strong><span>'+(records.length?go('work',words[0]):'')+(p.bio?go('about',k==='flux'?'Info':'About'):'')+(mail?go('contact','Contact'):'')+'</span></nav>';
 const div=s=>'<div>'+s+'</div>';
 const hero={
 vesper:art+div(role+title+line+place),flux:div(place+title+role+line)+art,tide:div(title+role+place)+art+line,
 opal:art+div(role+title+line+place),memo:div(title+role+line+place)+art,form:art+div(title+role+place)+line,
 groove:div(role+title+line+place)+art,plan:div(place+title+role)+art+line,pop:art+div(title+line+role+place),
 bare:div(title+role+place)+art+line
 }[k];
 const longest=Math.max(1,...(p.name||'Your Name').split(/\s+/).map(w=>Array.from(w).length));
 const wrap=body=>`<div class="nf simple nf-${k}" style="--fit:${Math.min(1,7/longest)}">${nav}<header>${hero}</header>${body}</div>`;
 if(miniature)return wrap('');
 const section=(id,i,html)=>html?`<section class="s s-${id}" id="${uid+id}"><h2>${words[i]}</h2>${html}</section>`:'';
 const split=x=>x.split('|').map(v=>v.trim());
 const items=records.map((record,i)=>{
   const [label,r,a,b,url,cover]=split(record),name=esc(label||'Project');
   const tag='<h3>'+name+'</h3>',image=img(cover,name),job=r?'<small>'+esc(r)+'</small>':'';
   const desc=[a,b].filter(Boolean).map(v=>'<p>'+esc(v)+'</p>').join('')+link(url,'View project ↗');
   const index='<b>'+num(i)+'</b>';
   switch(k){
    case 'vesper':return '<article><i>✧ &nbsp; '+(['I','II','III','IV','V','VI','VII','VIII','IX','X'][i]||num(i))+'</i>'+tag+image+job+desc+'</article>';
    case 'flux':return '<article><b>BLD_'+num(i)+'</b>'+image+tag+job+desc+'</article>';
    case 'tide':return '<figure>'+image+'<figcaption>'+index+div(tag+job+desc)+'</figcaption></figure>';
    case 'opal':return '<article>'+div(index+tag+job)+div(image+desc)+'</article>';
    case 'memo':return '<article>'+image+tag+job+desc+'</article>';
    case 'form':return '<article>'+index+div(tag+job)+div(image+desc)+'</article>';
    case 'groove':return '<article>'+index+div(tag+job+image+desc)+'</article>';
    case 'plan':return '<article><b>FIG. '+num(i)+'</b>'+div(job+tag+image)+div(desc)+'</article>';
    case 'pop':return '<article>'+image+'<span>✦</span>'+tag+job+desc+'</article>';
    case 'bare':return '<article>'+div(tag+job)+div(desc+image)+'</article>';
   }
 }).join('');
 const work=section('work',0,items?'<div class="pieces">'+items+'</div>':'');
 const about=section('about',1,p.bio?'<p>'+esc(p.bio)+'</p>':'');
 const skills=section('skills',2,String(p.skills||'').split(/[,\n]/).filter(x=>x.trim()).map(x=>'<span>'+esc(x.trim())+'</span>').join(''));
 const services=section('services',3,listLines(p.services).map(x=>{const [label,...rest]=split(x);return div('<h3>'+esc(label)+'</h3><p>'+esc(rest.join(' · '))+'</p>')}).join(''));
 const cv=section('cv',4,[['Experience',p.experience],['Education',p.education],['Achievement',p.awards]].flatMap(([label,rows])=>listLines(rows).map(row=>{const [v,...rest]=split(row);return div('<small>'+label+'</small><strong>'+esc(v)+'</strong><span>'+esc(rest.join(' · '))+'</span>')})).join(''));
 const contact=section('contact',5,mail?'<div class="links">'+mail+'</div>':'');
 const order={vesper:work+about+skills+cv+services,flux:about+skills+work+services+cv,tide:work+about+services+cv+skills,opal:about+work+services+skills+cv,memo:about+work+skills+services+cv,form:work+skills+about+services+cv,groove:work+about+cv+skills+services,plan:about+work+cv+services+skills,pop:skills+work+about+services+cv,bare:about+cv+work+skills+services};
 return wrap(order[k]+contact+'<footer>© '+new Date().getFullYear()+' '+n+(p.isDemo?' · Fictional portfolio':'')+'</footer>');
}

function mini(t,p){return '<div class="mini shot"><div inert aria-hidden="true">'+portfolio(p||demo(t),false,true).replace(/ id="[^"]*"/g,'')+'</div></div>'}

function emblem(k){
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const svg=g=>'<svg aria-hidden="true" viewBox="0 0 400 400" fill="currentColor">'+g+'</svg>';
 switch(k){
 case 'studio':return svg(repeat(16,j=>`<ellipse cx="200" cy="200" rx="185" ry="62" fill="none" stroke="currentColor" stroke-width="2" transform="rotate(${j*11.25} 200 200)"/>`));
 case 'mono':return svg(repeat(31,j=>`<path d="M20 ${154+j*6} q90 ${-240+j*11} 180 -30 t180 -30" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 4"/>`));
 case 'brief':return svg(repeat(4,j=>`<path transform="rotate(${90*j} 200 200)" d="M194 194 H26 V26 A168 168 0 0 1 194 194" fill="${['#fff','#b9d8ff','#ffb232','#fff'][j]}"/>`));
 case 'bold':return svg(repeat(12,j=>`<rect x="177" y="5" width="46" height="200" transform="rotate(${j*30} 200 200)"/>`));
 case 'quiet':return svg('<circle cx="200" cy="128" r="60" fill="#f2c580"/>'+repeat(35,j=>`<path d="M-20 ${165+j*7} Q90 ${80+j*10} 200 ${210+j*5} T430 ${145+j*9}" fill="none" stroke="currentColor" stroke-width="2"/>`));
 case 'paper':return svg(repeat(22,j=>`<circle cx="${200+65*Math.sin(j*.22)}" cy="${75+j*12}" r="${50+68*Math.sin(j*.15)}" stroke="currentColor" stroke-width="2" fill="none"/>`));
 case 'frame':return svg('<rect width="400" height="400" fill="#333"/><circle cx="280" cy="110" r="48" fill="#ddd"/>'+repeat(10,j=>`<path d="M0 ${140+j*26}L${100+j*23} ${70+j*29}L400 ${260+j*11}V400H0Z" fill="hsl(0 0% ${70-j*6}%)"/>`));
 case 'signal':return svg(repeat(16,j=>`<ellipse cx="200" cy="200" rx="188" ry="${22+j*3}" transform="rotate(${j*10} 200 200)" fill="${j%2?'#171612':'#ff4824'}" stroke="#ff4824" stroke-width="3"/>`));
 }
}
function portfolio(p,full=false,miniature=false){
 if(getT(p.template).fresh)return simplePortfolio(p,getT(p.template),miniature);
 const t=getT(p.template),k=t.id,sample=p.isDemo===true,uid='pf-'+slugify(p.slug||'sample')+'-';
 const name=esc(p.name||'Your Name'),role=esc(p.role||'Your professional title'),tag=esc(p.tagline||(sample?t.tag:p.location||'')),bio=esc(p.bio||'');
 const skills=String(p.skills||'').split(/[,\n]/).map(x=>esc(x.trim())).filter(Boolean);
 const img=(src,alt)=>'<img src="'+esc(src)+'" alt="'+alt+'" loading="lazy" referrerpolicy="no-referrer">';
 const num=i=>String(i+1).padStart(2,'0');
 const projects=listLines(p.projects).map((line,i)=>{
   const [title,r,pr,out,url,cover]=line.split('|').map(x=>x.trim());
   const h=esc(title||'Project'),s=sample?t.work[i]?.[4]:'';
   const image=validLink(cover)?img(validLink(cover),h):s?demoImage(s,'',title):'';
   const art='<div class="art">'+(image||artSvg(k,i,h))+'</div>';
   const notes=[pr,out].filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join('')+link(url,'View project ↗');
   const copy='<div class="copy"><small>'+esc(r)+'</small><h3>'+h+'</h3>'+notes+'</div>';
   const n=num(i),index='<b class="idx">'+n+'</b>';
   switch(k){
    case 'studio':return `<article>${art}<div>${index}${copy}</div></article>`;
    case 'mono':return `<details ${i?'':'open'}><summary>~/${h}</summary><div>${image?art:''}<div><small>${esc(r)}</small>${notes}</div></div></details>`;
    case 'brief':return `<article><small>FILE / ${n}</small>${image?art:''}${copy}</article>`;
    case 'frame':return `<figure>${art}<figcaption>${index}${copy}</figcaption></figure>`;
    case 'bold':return `<details><summary>${index}<span>${h}</span></summary><div>${art}<div><strong>${esc(r)}</strong>${notes}</div></div></details>`;
    case 'quiet':return `<article>${art}${copy}</article>`;
    case 'paper':return `<article>${index}<div><h3>${h}</h3><i>${esc(r)}</i></div><div>${notes}</div>${image?art:''}</article>`;
    case 'signal':return `<article><small>▶  CUT ${n}</small>${art}${copy}</article>`;
   }
 });
 const photo=validLink(p.photo),portrait=photo?img(photo,'Portrait of '+name):'';
 const cover=validLink(listLines(p.projects)[0]?.split('|')[5]?.trim());
 const visual=portrait||(sample&&['studio','frame'].includes(k)?demoImage(k==='studio'?'architecture.jpg':'mountain.jpg'):cover&&['studio','frame'].includes(k)?img(cover,''):emblem(k));
 const face='<div class="face">'+visual+'</div>';
 const sec=(key,title,html)=>html?'<section class="s s-'+key+'" id="'+uid+key+'"><h2>'+title+'</h2>'+html+'</section>':'';
 const go=(key,label)=>'<a href="#'+uid+key+'" data-port-anchor>'+label+'</a>';
 const links=(p.email?'<a href="mailto:'+esc(p.email)+'">'+esc(p.email)+'</a>':'')+link(p.resume,'Résumé')+link(p.linkedin,'LinkedIn')+link(p.website,'Website');
 const titles={
 studio:['Folio','Selected commissions','Correspondence'],mono:['~/home','projects/','connect.sh'],brief:['Student portfolio','Project files','Get in touch'],frame:['Photographs','The collection','Enquiries'],bold:['Index','Work','Say hello!'],quiet:['Practice','Case notes','Begin a conversation'],paper:['Contents','Studies','Correspondence'],signal:['Playhead','Sequence','Roll credits']
 }[k];
 const initials=esc((p.name||'Your Name').trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]).join('').toUpperCase());
 const nav=`<nav><strong>${k==='mono'?'>_ ':initials+' / '}${titles[0]}</strong><span>${projects.length?go('work',k==='frame'?'Series':'Work'):''}${bio?go('about',k==='mono'?'README':'About'):''}${links?go('contact','Contact ↗'):''}</span></nav>`;
 const meta='<p class="role">'+role+'</p>',title='<h1>'+name+'</h1>',line=tag?'<p class="lead">'+tag+'</p>':'';
 const place=p.location&&(sample||p.tagline)?'<small>'+esc(p.location)+'</small>':'';
 const count=num(projects.length-1);
 const hero={
 studio:`<div>${meta}${title}${line}${place}</div>${face}`,
 mono:`<div><small>$ whoami</small>${title}${meta}${line}${place}</div>${face}`,
 brief:`<div>${meta}${title}${place}</div>${face}<div class="briefline">${line}${projects.length?go('work',count+' files ↓'):''}</div>`,
 frame:`${face}<div>${place}${title}${meta}${line}</div>`,
 bold:`<div>${meta}${place}</div><h1>${name.split(' ').map(w=>'<span>'+w+'</span>').join('')}</h1>${face}${line}`,
 quiet:`${face}<div>${meta}${title}${line}${place}</div>`,
 paper:`<div>${meta}${place}</div>${title}<div>${line}${face}</div>`,
 signal:`${face}<div>${title}${meta}${line}${place}</div>`
 }[k];
 const top=nav+'<header>'+hero+'</header>';
 const longest=Math.max(...(p.name||'').split(/\s+/).map(x=>Array.from(x).length));
 const scale=Math.min(1,({studio:6,brief:9,mono:10,frame:10,quiet:8,bold:6,paper:9,signal:6})[k]/longest);
 const wrap=body=>'<div style="--fit:'+scale+'" class="nf nf-'+k+'">'+body+'</div>';
 if(miniature)return wrap(top);
 const controls=k==='signal'&&projects.length>1?'<div class="reel-tools"><button type="button" aria-label="Previous project" data-step="-1">←</button><button type="button" aria-label="Next project" data-step="1">→</button></div>':'';
 const work=projects.length?sec('work',titles[1],controls+'<div class="list">'+projects.join('')+'</div>'):'';
 const contact=sec('contact',titles[2],links?'<div class="links">'+links+'</div>':'');
 const credits=sample?[...new Set(t.work.map(w=>w[4]).filter(Boolean))].map((a,i)=>'<a href="'+sampleAssets[a]+'" target="_blank" rel="noopener noreferrer">Photo '+(i+1)+'</a>').join(' '):'';
 const foot='<footer>© '+new Date().getFullYear()+' '+name+(sample?' · Fictional portfolio concept ':'')+credits+'</footer>';
 const services=(sample?more(k)[1].split(';').map(x=>x.split(':')):listLines(p.services).map(x=>x.split('|'))).map(([a,b])=>[esc(a.trim()),esc(b?.trim())]);
 const cv=[['Experience',p.experience],['Education',p.education],['Achievements',p.awards]].flatMap(r=>listLines(r[1]).map(x=>{const v=x.split('|').map(y=>esc(y.trim()));return [r[0],v[0],v.slice(1).join(' · ')]}));
 const {a,s,v,c}=inner(k,bio,skills,services,cv,sec);
 const order={studio:work+a+s+v+c,mono:a+work+s+c+v,brief:a+c+work+s+v,frame:work+s+a+v+c,bold:s+work+a+c+v,quiet:a+v+work+s+c,paper:a+s+work+v+c,signal:work+v+a+s+c};
 return wrap(top+order[k]+contact+foot);
}
function card(t){return '<article class="template '+(t.fresh?'is-new':'')+'"><button class="thumb" data-action="preview" data-id="'+t.id+'" aria-label="Preview '+esc(t.name)+'">'+mini(t)+'</button><div class="meta"><div class="meta-line"><h3>'+esc(t.name)+'</h3><span class="price">₹'+t.price+'/yr</span></div><p>'+esc(t.cat)+' · '+esc(t.style)+'</p><div class="actions"><button class="btn" data-action="preview" data-id="'+t.id+'">Preview</button><button class="btn black" data-action="use" data-id="'+t.id+'">Use template</button></div></div></article>'}
let featureIndex=0;
const picks=['tide','flux','vesper','pop','groove','memo','form','opal','plan','bare'];
function showFeature(dir=0){
 const card=$('.feature-preview');
 if(!card)return;
 featureIndex=(featureIndex+dir+picks.length)%picks.length;
 const t=getT(picks[featureIndex]);
 card.dataset.id=t.id;
 card.setAttribute('aria-label','Preview '+t.name);
 card.innerHTML=mini(t);
 $('#featured-label').textContent=t.name+'  /  '+t.style;
 $('.showcase').dataset.pick=t.id;
 if(dir&&!reduceMotion())card.firstElementChild.animate([{opacity:.3,transform:'translateX('+dir*35+'px) rotate('+dir*2+'deg)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
}
function openPreset(t,step=0){
 const previous=focusBefore||document.activeElement;
 const group=Array.from(document.querySelectorAll('#template-grid .thumb'),b=>b.dataset.id);
 const ids=previous?.classList.contains('feature-preview')||!group.includes(t.id)?picks:group;
 const i=ids.indexOf(t.id);
 const pager=ids.length>1?`<div class="pager"><button class="round" data-action="cycle" data-step="-1" data-id="${ids[(i+ids.length-1)%ids.length]}" aria-label="Previous template">←</button><span>${i+1} / ${ids.length}</span><button class="round" data-action="cycle" data-step="1" data-id="${ids[(i+1)%ids.length]}" aria-label="Next template">→</button></div>`:'';
 openModal(t.name+' · '+t.style,portfolio(demo(t),true),pager+'<button class="btn black" data-action="use" data-id="'+t.id+'">Use template</button>');
 focusBefore=previous;
 if(step){
   const back=$('.dialog-backdrop');
   back.classList.add('switching');
   back.querySelector('[data-step="'+step+'"][data-action="cycle"]')?.focus({preventScroll:true});
   if(!reduceMotion())back.querySelector('.nf').animate([{opacity:.4,transform:'translateX('+step*40+'px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');
 if(!b)return;
 if(b.dataset.action==='feature') showFeature(Number(b.dataset.step));
 if(b.dataset.action==='cycle') openPreset(getT(b.dataset.id),Number(b.dataset.step));
 if(b.dataset.action==='browse')$('.sectionhead')?.scrollIntoView({behavior:reduceMotion()?'instant':'smooth'});
});
document.addEventListener('keydown',ev=>{
 if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.target.closest('input,textarea,select,.nf'))return;
 const d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;
 if(d&&$('.pager')){ev.preventDefault();$('.pager [data-step="'+d+'"]')?.click()}
});
document.addEventListener('pointerdown',ev=>{
 const b=ev.target.closest('button.btn,.round,.pill,.icon-btn,.creation-option,.avatar');
 if(!b||b.disabled||reduceMotion()||ev.button!==0)return;
 const rect=b.getBoundingClientRect();
 const wave=document.createElement('span');
 wave.className='press-wave';wave.setAttribute('aria-hidden','true');
 const size=Math.hypot(rect.width,rect.height)*2;
 Object.assign(wave.style,{width:size+'px',height:size+'px',left:ev.clientX-rect.left-size/2+'px',top:ev.clientY-rect.top-size/2+'px'});
 b.append(wave);
 setTimeout(()=>wave.remove(),490);
},{passive:true});

function renderHome(){app.innerHTML='<div class="wrap"><section class="hero"><div class="hero-copy"><div class="edition-tag"><i></i> 10 new designs</div><h1>Your work.<br>Your style.</h1><p>Start with a template or bring your own code. Make it yours and export a complete website.</p><div class="hero-buttons"><button class="btn black" data-action="new">Create portfolio</button><button class="btn" data-action="browse">Explore ↓</button></div></div><div class="showcase"><button class="feature-preview" data-action="preview"></button><div class="showcase-row"><span id="featured-label" aria-live="polite"></span><button class="round" data-action="feature" data-step="-1" aria-label="Previous featured design">←</button><button class="round" data-action="feature" data-step="1" aria-label="Next featured design">→</button></div></div></section><div class="sectionhead"><div><h2>Explore templates</h2><p id="result-count" role="status"></p></div><label class="searchbar">'+searchIcon+'<input id="search" type="search" placeholder="Search templates" aria-label="Search templates" value="'+esc(query)+'"></label></div><div class="filters"><div class="pills" aria-label="Filter templates">'+['All','New','Student','Designer','Developer','Photographer','Professional'].map(c=>'<button class="pill '+(filter===c?'active':'')+'" data-action="filter" data-id="'+c+'" aria-pressed="'+(filter===c)+'">'+c+'</button>').join('')+'</div><label class="sort">Sort by <select id="sort"><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Name: A–Z</option></select></label></div><div id="template-grid" class="grid" aria-live="polite"></div></div>';$('#sort').value=sort;showFeature();renderGrid()}
function renderGrid(){let arr=templates.filter(t=>(filter==='All'||filter==='New'&&t.fresh||t.cat===filter)&&[t.name,t.cat,t.style,t.desc].join(' ').toLowerCase().includes(query.toLowerCase().trim()));$('#result-count').textContent=arr.length+' of '+templates.length+' designs';
if(sort==='recommended')arr.sort((a,b)=>Number(!!b.fresh)-Number(!!a.fresh));
if(sort==='low')arr.sort((a,b)=>a.price-b.price);if(sort==='high')arr.sort((a,b)=>b.price-a.price);if(sort==='az')arr.sort((a,b)=>a.name.localeCompare(b.name));$('#template-grid').innerHTML=arr.length?arr.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No templates found</h3><p>Try a different search or filter.</p><button class="btn" data-action="reset-filter">Clear filters</button></div>';decorate($('#template-grid'));revealCards($('#template-grid'))}
function creationCard(p){const custom=p.kind==='code',name=esc(p.name||'Untitled portfolio'),id=esc(p.id),published=!!p.publishedSnapshot;return '<article class="template creation-card"><button class="thumb" data-action="view" data-id="'+id+'" aria-label="Preview '+name+'">'+(custom?'<div class="code-thumbnail"><span>&lt;/&gt;</span><strong>'+name+'</strong><small>Custom HTML portfolio</small></div>':mini(getT(p.template),p))+'</button><div class="meta"><div class="meta-line"><h3>'+name+'</h3><span class="creation-status '+(published?'published':'')+'">'+(published?'Published locally':'Draft')+'</span></div><p>'+esc(custom?'Custom code':getT(p.template).name+' template')+'</p><div class="creation-url">'+(published?'#portfolio/'+esc(p.publishedSnapshot.slug):'Address: '+esc(p.slug))+'</div><div class="actions"><button class="btn" data-action="edit" data-id="'+id+'">Edit</button><button class="btn" data-action="view" data-id="'+id+'">Preview</button><button class="icon-btn" data-action="delete" data-id="'+id+'" aria-label="Delete '+name+'">Delete</button><button class="btn" data-action="duplicate" data-id="'+id+'">Duplicate</button></div><div class="actions publish-actions"><button class="btn black" data-action="publish-draft" data-id="'+id+'">'+(published?'Republish locally':'Publish locally')+'</button>'+(published?'<button class="btn" data-action="open-published" data-id="'+id+'">Open</button><button class="btn" data-action="unpublish" data-id="'+id+'">Unpublish</button>':'')+'</div></div></article>'}
function renderCreations(){app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>Your creations</h1><p>Choose how to build your portfolio, or manage existing work.</p></div></div><div class="creation-options"><button class="creation-option" data-action="choose-template"><div class="option-mark option-templates"><i></i><i></i><i></i></div><h2>Choose from templates</h2><p>Pick a design, personalize your details and preview it.</p><span class="btn black">Browse templates</span></button><button class="creation-option" data-action="new-code"><div class="option-mark option-code">&lt;/&gt;</div><h2>Upload code</h2><p>Use your own HTML, CSS and JavaScript to build a custom portfolio.</p><span class="btn black">Create from code</span></button></div><div class="sectionhead"><div><h2>My portfolios</h2><p>Drafts and local published snapshots. Export HTML for external hosting.</p></div></div>'+(data.creations.length?'<div class="grid">'+data.creations.map(creationCard).join('')+'</div>':'<div class="empty"><div class="empty-symbol">▤</div><h3>No portfolios yet</h3><p>Choose either creation method above to get started.</p></div>')+'</div>'}
function renderSettings(){const s=data.settings;app.innerHTML='<div class="wrap settings"><div class="page-title"><div><h1>Settings</h1><p>Manage your profile and studio preferences.</p></div></div><section class="setting-card appearance-card"><h2>Appearance</h2><p>Choose the studio theme. Portfolio templates keep their own design.</p><div class="theme-options"><button class="theme-option" data-action="theme" data-id="dark" aria-pressed="'+(s.theme!=='light')+'"><span class="theme-swatch swatch-dark"><i></i><b></b></span><span>Dark</span></button><button class="theme-option" data-action="theme" data-id="light" aria-pressed="'+(s.theme==='light')+'"><span class="theme-swatch swatch-light"><i></i><b></b></span><span>Light</span></button></div></section><form id="settings-form"><section class="setting-card"><h2>Profile</h2><p>Personal details used when you create a portfolio.</p><div class="fields"><div class="field"><label for="setting-name">Full name</label><input id="setting-name" name="name" value="'+esc(s.name)+'" placeholder="Your name"></div><div class="field"><label for="setting-email">Email</label><input id="setting-email" name="email" type="email" value="'+esc(s.email)+'" placeholder="you@example.com"></div></div><button class="btn black" type="submit">Save preferences</button></section><section class="setting-card"><h2>Publishing preferences</h2><p>Set the domain displayed in the portfolio editor. Live domain routing is not connected in this preview.</p><div class="field"><label for="setting-domain">Portfolio domain</label><input id="setting-domain" name="domain" value="'+esc(s.domain)+'" placeholder="foliohome.in" pattern="[A-Za-z0-9.-]+"></div><button class="btn" type="submit">Save domain</button></section></form><section class="setting-card"><h2>Account & billing</h2><p>This preview uses local storage. Google sign-in, payment verification and subscription management will be connected in the production backend.</p></section><section class="setting-card"><h2>Data & backup</h2><p>Export creations or import a previously exported studio backup.</p><div class="actions"><button class="btn" data-action="backup">Export backup</button><button class="btn" data-action="import">Import backup</button><input hidden type="file" id="import-file" accept="application/json,.json"></div></section></div>'}
const listLines=v=>String(v||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
function validLink(v){try{let u=new URL(String(v));return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(v,label){const url=validLink(v);return url?'<a class="port-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':''}
function optionalField(p,k,label,placeholder='',type='text',area=false){return '<div class="field"><label for="'+k+'">'+label+'</label>'+(area?'<textarea id="'+k+'" name="'+k+'" maxlength="3500" placeholder="'+esc(placeholder)+'">'+esc(p[k])+'</textarea>':'<input id="'+k+'" name="'+k+'" type="'+type+'" maxlength="500" placeholder="'+esc(placeholder)+'" value="'+esc(p[k])+'">')+'</div>'}
function extendedFields(p){return '<details class="form-group" open><summary>Professional background</summary>'+optionalField(p,'tagline','Tagline','A short statement')+optionalField(p,'services','Services or focus areas','Title | Description (one per line)','text',true)+optionalField(p,'location','Location','City, country')+optionalField(p,'skills','Skills','Communication, Excel, Python…','text',true)+optionalField(p,'experience','Experience','Role | Organization | Dates | Contribution','text',true)+optionalField(p,'education','Education','Degree | Institution | Year','text',true)+optionalField(p,'awards','Certifications & achievements','Certification | Issuer | Year','text',true)+'</details><details class="form-group"><summary>Media & links</summary>'+optionalField(p,'photo','Portrait image URL','https://…','url')+optionalField(p,'resume','Résumé / CV URL','https://…','url')+optionalField(p,'linkedin','LinkedIn URL','https://…','url')+optionalField(p,'website','Website URL','https://…','url')+'</details>'}
function renderEditor(){const p=editor;app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>'+esc(p.id?'Edit portfolio':'Create portfolio')+'</h1><p>Make this design yours. Preview changes as you type.</p></div><button class="btn" data-action="cancel-edit">Back</button></div><div class="editor"><form id="editor-form" class="editor-panel"><h2>Portfolio details</h2><div class="field"><label for="template">Template</label><select name="template" id="template">'+templates.map(t=>'<option value="'+t.id+'" '+(t.id===p.template?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div><div class="field"><label for="name">Full name</label><input required maxlength="70" id="name" name="name" placeholder="Your name" value="'+esc(p.name)+'"></div><div class="field"><label for="slug">Portfolio address</label><input required maxlength="50" pattern="[a-z0-9]+(-[a-z0-9]+)*" id="slug" name="slug" placeholder="your-name" value="'+esc(p.slug)+'"><span style="font-size:12px;color:#777" id="url-preview"></span></div><div class="field"><label for="role">Professional title</label><input id="role" name="role" maxlength="100" placeholder="Designer, student, developer…" value="'+esc(p.role)+'"></div><div class="field"><label for="bio">About you</label><textarea id="bio" name="bio" maxlength="1000" placeholder="Write a short introduction">'+esc(p.bio)+'</textarea></div><div class="field"><label for="projects">Projects & achievements</label><textarea id="projects" name="projects" maxlength="2000" placeholder="Title | Role | Process | Outcome | Project URL | Image URL">'+esc(p.projects)+'</textarea><small>One project per line. Use | between optional details.</small></div>'+extendedFields(p)+'<div class="field"><label for="email">Public contact email (optional)</label><input id="email" type="email" name="email" value="'+esc(p.email)+'"></div><div class="editor-actions"><button type="submit" class="btn">Save portfolio</button><button type="button" class="btn black" data-action="publish-editor">Publish locally</button><button type="button" class="btn" data-action="export-editor">Export HTML</button></div><div class="notice">Drafts are saved on this browser. Export a standalone HTML file to host independently. Local publishing creates a snapshot in this browser. Public hosting and billing are not connected.</div></form><section class="editor-preview"><div class="preview-toolbar"><span>Live preview</span><div><button class="btn" data-action="desktop">Desktop</button> <button class="btn" data-action="mobile">Mobile</button></div></div><div id="live-preview" class="preview-shell"></div></section></div></div>';refreshPreview();decorate(app)}
const codeLimit=500000;
function codeDocument(p,preview=false){
 const html=String(p.html||''),css=String(p.css||''),js=String(p.js||'');
 const policy=preview?'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src \'none\'; frame-src \'none\'; object-src \'none\'; form-action \'none\'; base-uri \'none\'">':'';
 const escapeClose=(text,tag)=>text.replace(new RegExp('</'+tag,'gi'),'<\\/'+tag);
 const prefix='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+policy;
 return prefix+html+(css?'<style>'+escapeClose(css,'style')+'</style>':'')+(js?'<script>'+escapeClose(js,'script')+'</script>':'');
}
function codeFrame(p){return '<iframe class="custom-frame" sandbox="allow-scripts" referrerpolicy="no-referrer" title="'+esc(p.name||'Custom portfolio')+' — isolated preview" srcdoc="'+esc(codeDocument(p,true))+'"></iframe>'}
function renderCodeEditor(){const p=editor;app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>'+esc(p.id?'Edit custom portfolio':'Create from code')+'</h1><p>Upload a self-contained HTML file or paste your own code.</p></div><button class="btn" data-action="cancel-edit">Back</button></div><div class="editor code-editor"><form id="code-form" class="editor-panel"><h2>Portfolio details</h2><div class="field"><label for="code-name">Portfolio name</label><input id="code-name" name="name" required maxlength="70" value="'+esc(p.name)+'" placeholder="Your portfolio"></div><div class="field"><label for="code-slug">Portfolio address</label><input required id="code-slug" name="slug" maxlength="50" pattern="[a-z0-9]+(-[a-z0-9]+)*" value="'+esc(p.slug)+'" placeholder="your-name"></div><div class="field"><label for="code-files">Upload HTML, CSS or JS files</label><input id="code-files" type="file" accept=".html,.htm,.css,.js" multiple><small>One file per type. Combined maximum 500 KB. Use data-embedded assets in preview.</small></div><div class="field"><label for="code-html">HTML</label><textarea required id="code-html" name="html" spellcheck="false" maxlength="500000" placeholder="&lt;h1&gt;My portfolio&lt;/h1&gt;">'+esc(p.html)+'</textarea></div><details class="form-group"><summary>Optional CSS and JavaScript</summary><div class="field"><label for="code-css">CSS</label><textarea id="code-css" name="css" spellcheck="false" maxlength="500000">'+esc(p.css)+'</textarea></div><div class="field"><label for="code-js">JavaScript</label><textarea id="code-js" name="js" spellcheck="false" maxlength="500000">'+esc(p.js)+'</textarea></div></details><div class="editor-actions"><button type="button" class="btn" data-action="refresh-code">Run preview</button><button type="submit" class="btn">Save draft</button><button type="button" class="btn black" data-action="publish-editor">Publish locally</button><button type="button" class="btn" data-action="export-editor">Export HTML</button></div><div class="notice">Only run code you trust. Preview scripts run in an isolated frame; external assets, network requests, forms and access to studio storage are restricted. Local publishing is visible only in this browser; export HTML to host it on your own domain.</div></form><section class="editor-preview"><div class="preview-toolbar"><span>Isolated preview</span><div><button class="btn" data-action="desktop" aria-pressed="true">Desktop</button> <button class="btn" data-action="mobile" aria-pressed="false">Mobile</button></div></div><div id="live-preview" class="preview-shell code-shell">'+(p.html?codeFrame(p):'<div class="code-empty">Upload or paste HTML, then run preview.</div>')+'</div></section></div></div>';decorate(app)}
function startCode(){editor={kind:'code',id:null,name:'',slug:'',html:'',css:'',js:''};location.hash='code'}
function codeSize(p){return new TextEncoder().encode(String(p.html||'')+String(p.css||'')+String(p.js||'')).length}
function publishSnapshot(p){const {publishedSnapshot,published,...draft}=p;return {...draft,publishedAt:new Date().toISOString()}}
function showPublished(slug){const p=data.creations.find(x=>x.publishedSnapshot?.slug===slug)?.publishedSnapshot;app.innerHTML='<div class="wrap published-wrap"><div class="page-title"><div><h1>'+esc(p?.name||'Portfolio unavailable')+'</h1><p>'+(p?'Published locally · only this browser':'This local snapshot does not exist in this browser.')+'</p></div><button class="btn" data-action="return-creations">Back to creations</button></div>'+(p?(p.kind==='code'?'<div class="published-code">'+codeFrame(p)+'</div>':portfolio({...p,isDemo:false},true)):'')+'</div>';revealPortfolio(app)}
function updatePublication(p,remove=false){const next={...p};if(remove){delete next.publishedSnapshot;delete next.published}else{if(data.creations.some(x=>x.id!==p.id&&x.publishedSnapshot?.slug===p.slug)){toast('This address is already published locally.');return}next.publishedSnapshot=publishSnapshot(p);next.published=true}const old=data.creations;data.creations=old.map(x=>x.id===p.id?next:x);if(!storage()){data.creations=old;return}renderCreations();decorate(app);revealCards(app);toast(remove?'Local portfolio unpublished':'Portfolio published locally')}
function refreshPreview(){if(!editor||!$('#live-preview'))return;$('#live-preview').innerHTML=portfolio({...editor,isDemo:false});revealPortfolio($('#live-preview'));$('#url-preview').textContent=(data.settings.domain||'foliohome.in')+'/'+(editor.slug||'your-name')}
function start(t){editor={id:null,template:t||templates[0].id,name:data.settings.name||'',slug:slugify(data.settings.name||''),role:'',bio:'',projects:'',email:data.settings.email||''};if(location.hash==='#editor')route();else location.hash='editor'}
let modalEpoch=0,portfolioObserver;
function openModal(t,body,buttons='',small=false){modalEpoch++;portfolioObserver?.disconnect();focusBefore=document.activeElement;$('#modal-root').innerHTML='<div class="dialog-backdrop" data-action="close-backdrop"><section class="dialog '+(small?'small-dialog':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(t)+'">'+(small?'<h2>'+esc(t)+'</h2>':'<div class="dialog-head"><h2>'+esc(t)+'</h2><button class="icon-btn" data-action="close" aria-label="Close preview">✕</button></div>')+'<div class="'+(small?'':'dialog-body')+'">'+body+'</div><div class="dialog-footer">'+buttons+'</div></section></div>';document.body.style.overflow='hidden';decorate($('#modal-root'));$('#modal-root button')?.focus();revealPortfolio($('#modal-root'))}
function closeModal(immediate=false){const root=$('#modal-root'),back=root.firstElementChild;if(!back||back.classList.contains('closing')&&!immediate)return;const epoch=++modalEpoch;const finish=()=>{if(epoch!==modalEpoch)return;portfolioObserver?.disconnect();root.innerHTML='';document.body.style.overflow='';focusBefore?.focus({preventScroll:true})};if(immediate||reduceMotion()){finish();return}back.classList.remove('switching');back.classList.add('closing');setTimeout(finish,245)}
function demo(t){if(t.fresh)return {...t,template:t.id,isDemo:true,name:t.sample,tagline:t.tag,location:t.place,projects:t.work.map(w=>w.join('|')).join('\n'),email:t.sample.split(' ')[0].toLowerCase()+'@example.com'};const m=more(t.id);return {isDemo:true,template:t.id,name:t.sample,role:t.role,location:t.place,bio:t.bio,skills:t.skills,projects:t.work.map(w=>w.slice(0,4).join(' | ')).concat(m[0].split(';').filter(Boolean)).join('\n'),experience:t.experience+'\n'+m[2],awards:m[3],education:t.education,email:t.sample.split(' ')[0].toLowerCase()+'@example.com'}}
function saveEditor(publish=false){const form=editor?.kind==='code'?$('#code-form'):$('#editor-form');if(!form?.reportValidity())return false;const p=editor;if(p.kind==='code'&&codeSize(p)>codeLimit){toast('Combined code exceeds 500 KB.');return false}if(data.creations.some(x=>x.id!==p.id&&(x.slug===p.slug||x.publishedSnapshot?.slug===p.slug))){toast('That address is already used by one of your creations.');return false}if(!p.id)p.id=crypto.randomUUID?.()||Date.now().toString();const next={...p,updated:new Date().toISOString()};if(publish){next.publishedSnapshot=publishSnapshot(next);next.published=true}const old=data.creations;data.creations=[next,...old.filter(x=>x.id!==p.id)];if(!storage()){data.creations=old;return false}toast(publish?'Portfolio published locally':'Portfolio saved');editor=null;location.hash='creations';return true}
function download(filename,content,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function exportHTML(p){if(!p)return;if(p.kind==='code'){if(codeSize(p)>codeLimit){toast('Combined code exceeds 500 KB.');return}download((p.slug||'portfolio')+'.html',codeDocument(p,false),'text/html');toast('HTML download ready — run trusted code only');return}try{const css=await exportStyles(getT(p.template).id);download((p.slug||'portfolio')+'.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(p.name||'Portfolio')+'</title><style>'+css+'body{margin:0}</style></head><body>'+portfolio({...p,isDemo:false},true)+'<script>(' + activatePortfolioMotion.toString() + ')(document);</script></body></html>','text/html');toast('HTML download ready')}catch{toast('Could not prepare HTML export. Try again.')}}
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let routeEpoch=0,firstRoute=true;
/* Viewport-triggered, once-only movement. Works in either a page or a scrollable dialog. */
function makeRevealController(){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const waiting=new Set();
  const headingSelector='.hero-copy h1,.sectionhead h2,.page-title h1,.setting-card h2,.empty h3,.editor-panel>h2,.portfolio .port-hero h1,.portfolio .port-section>h2';
  const blockSelector='.template,.sectionhead p,.filters,.empty p,.setting-card>p,.editor-preview,.portfolio .port-role,.portfolio .port-location,.portfolio .port-photo,.portfolio .port-ctas,.portfolio .port-section>p,.portfolio .work-card,.portfolio .skill-list>span,.portfolio .timeline-item,.portfolio>footer';
  function show(el){
    waiting.delete(el);observer?.unobserve(el);
    el.classList.add('motion-in');
  }
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(!entry.target.isConnected){waiting.delete(entry.target);observer.unobserve(entry.target)}else if(entry.isIntersecting)show(entry.target)});
  },{threshold:0,rootMargin:'0px 0px -12px 0px'}):null;
  function words(el){
    const name=el.innerText||el.textContent;
    let count=0;
    for(const node of Array.from(el.childNodes)){
      if(node.nodeType!==Node.TEXT_NODE)continue;
      const fragment=document.createDocumentFragment();
      for(const part of node.textContent.split(/(\s+)/)){
        if(!part)continue;
        if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));continue}
        const mask=document.createElement('span'),word=document.createElement('span');
        mask.className='motion-word';word.className='motion-word-inner';
        mask.setAttribute('aria-hidden','true');word.textContent=part;
        word.style.setProperty('--word-delay',Math.min(count++,6)*42+'ms');
        mask.append(word);fragment.append(mask);
      }
      node.replaceWith(fragment);
    }
    if(count)el.setAttribute('aria-label',name.replace(/\s+/g,' ').trim());
  }
  function register(root){
    if(!root||!observer||reduced.matches)return;
    for(const el of waiting)if(!el.isConnected){observer.unobserve(el);waiting.delete(el)}
    const elements=[...root.querySelectorAll(headingSelector+','+blockSelector)];
    let stagger=0;
    for(const el of elements){
      if(el.closest('#live-preview,.portfolio,.nf')||el.classList.contains('motion-ready'))continue;
      const text=el.matches(headingSelector);
      el.classList.add('motion-ready',text?'motion-text':'motion-block');
      if(text)words(el);
      if(el.matches('.template,.work-card,.skill-list>span,.timeline-item'))el.style.setProperty('--reveal-delay',(stagger++%3)*65+'ms');
      if(el.matches('.hero-copy h1'))el.style.setProperty('--reveal-delay','390ms');
      waiting.add(el);observer.observe(el);
    }
  }
  document.addEventListener('focusin',event=>{for(const el of [...waiting])if(el.contains(event.target))show(el)});
  reduced.addEventListener?.('change',event=>{if(event.matches)for(const el of [...waiting])show(el)});
  return register;
}
const registerReveals=makeRevealController();
function revealCards(root){registerReveals(root)}
/* One motion system per template, observed only as content enters view. */

async function exportStyles(id){
 const read=async path=>{const res=await fetch(path);if(!res.ok)throw Error(path);return res};
 let css=await (await read('presets.css')).text();
 css=css.replace(/@font-face[^}]+}/g,x=>x.includes('fonts/'+id+'.ttf')?x:'');
 if(css.includes('fonts/'+id+'.ttf')){
   const font=await (await read('fonts/'+id+'.ttf')).blob();
   const url=await new Promise((ok,bad)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=bad;f.readAsDataURL(font)});
   const license=await (await read('fonts/'+id+'.txt')).text();
   css='/* '+license+' */'+css.replace('fonts/'+id+'.ttf',url);
 }
 return css;
}
function activatePortfolioMotion(root){
 root.querySelectorAll('.nf .reel-tools button').forEach(btn=>{
   btn.onclick=()=>{
     const rail=btn.parentElement.nextElementSibling;
     const step=rail.children[1].offsetLeft-rail.firstElementChild.offsetLeft;
     const max=rail.scrollWidth-rail.clientWidth;
     const dir=Number(btn.dataset.step);
     const left=dir>0&&rail.scrollLeft>=max-2?0:dir<0&&rail.scrollLeft<2?max:rail.scrollLeft+step*dir;
     rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   }
 });

 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return null;
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){e.target.classList.add('played');observer.unobserve(e.target)}
 });
 root.querySelectorAll('.nf .s').forEach(el=>observer.observe(el));
 return observer;
}
function revealPortfolio(root){portfolioObserver?.disconnect();portfolioObserver=activatePortfolioMotion(root)}
async function route(){const epoch=++routeEpoch;closeModal(true);if(!firstRoute&&!reduceMotion()&&app.firstElementChild){app.classList.add('route-out');await new Promise(r=>setTimeout(r,140));if(epoch!==routeEpoch)return}app.classList.remove('route-out');let path=location.hash.slice(1)||'home';const publishedSlug=path.startsWith('portfolio/')?path.slice(10):'';if(publishedSlug)path='published';if(!['home','templates','creations','settings','editor','code','published'].includes(path))path='home';if(['editor','code'].includes(path)&&!editor){location.hash='creations';return}document.querySelectorAll('[data-nav]').forEach(a=>{let active=a.dataset.nav===(['editor','code','published'].includes(path)?'creations':path==='templates'?'home':path);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(path==='home'||path==='templates')renderHome();if(path==='creations')renderCreations();if(path==='settings')renderSettings();if(path==='editor')renderEditor();if(path==='code')renderCodeEditor();if(path==='published')showPublished(publishedSlug);decorate();revealCards(app);app.firstElementChild?.classList.add('route-in');firstRoute=false;if(path==='templates')requestAnimationFrame(()=>$('.sectionhead')?.scrollIntoView({block:'start',behavior:reduceMotion()?'instant':'smooth'}));else window.scrollTo(0,0)}

document.addEventListener('click',e=>{const anchor=e.target.closest('[data-port-anchor]');if(anchor){e.preventDefault();const target=[...anchor.closest('.nf').querySelectorAll('[id]')].find(el=>el.id===anchor.getAttribute('href').slice(1));target?.scrollIntoView({behavior:reduceMotion()?'instant':'smooth',block:'start'});return}const el=e.target.closest('[data-action]');if(!el)return;let a=el.dataset.action,id=el.dataset.id,p=data.creations.find(x=>x.id===id);if(a==='close-backdrop'){if(e.target===el)closeModal();return}if(a==='new'||a==='return-creations'){closeModal();if(location.hash==='#creations')window.scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'});else location.hash='creations';return}if(a==='choose-template'){location.hash='templates';return}if(a==='new-code'){startCode();return}if(a==='refresh-code'&&editor){if(codeSize(editor)>codeLimit){toast('Combined code exceeds 500 KB.');return}$('#live-preview').innerHTML=codeFrame(editor);return}if(a==='publish-editor'){saveEditor(true);return}if(a==='publish-draft'&&p){updatePublication(p);return}if(a==='unpublish'&&p){updatePublication(p,true);return}if(a==='open-published'&&p?.publishedSnapshot){location.hash='portfolio/'+p.publishedSnapshot.slug;return}if(a==='settings'){location.hash='settings';return}if(a==='theme'){data.settings.theme=id==='light'?'light':'dark';applyTheme();document.querySelectorAll('[data-action=theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===data.settings.theme)));if(storage())toast('Appearance saved');return}if(a==='filter'){filter=id;document.querySelectorAll('.pill').forEach(b=>{b.classList.toggle('active',b.dataset.id===id);b.setAttribute('aria-pressed',b.dataset.id===id)});renderGrid()}if(a==='reset-filter'){filter='All';query='';renderHome();decorate(app);revealCards(app)}if(a==='preview'){focusBefore=el;openPreset(getT(id))}if(a==='use'){closeModal();start(id)}if(a==='close')closeModal();if(a==='edit'&&p){editor={...p};location.hash=p.kind==='code'?'code':'editor'}if(a==='view'&&p)openModal(p.name||'Portfolio',p.kind==='code'?codeFrame(p):portfolio({...p,isDemo:false},true),'<button class="btn" data-action="export" data-id="'+esc(id)+'">Export HTML</button><button class="btn black" data-action="close">Done</button>');if(a==='delete'&&p)openModal('Delete portfolio?','<p>“'+esc(p.name)+'” will be removed from your local creations. Export a backup first if you want to keep it.</p>','<button class="btn" data-action="close">Cancel</button><button class="btn danger" data-action="confirm-delete" data-id="'+esc(id)+'">Delete</button>',true);if(a==='confirm-delete'&&p){let old=data.creations;data.creations=old.filter(x=>x.id!==id);if(storage()){closeModal();renderCreations();decorate(app);revealCards(app);toast('Portfolio deleted')}else data.creations=old}if(a==='cancel-edit'){editor=null;location.hash='creations'}if(a==='mobile'||a==='desktop'){$('#live-preview').classList.toggle('mobile',a==='mobile');document.querySelectorAll('[data-action=mobile],[data-action=desktop]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===a)))}if(a==='export')exportHTML(p);if(a==='export-editor')exportHTML(editor);if(a==='backup'){download('foliohome-backup.json',JSON.stringify(data,null,2),'application/json');toast('Backup ready')}if(a==='import')$('#import-file').click()});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;renderGrid()}if(e.target.closest('#code-form')&&e.target.name&&editor){const k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#code-slug').value=editor.slug}editor[k]=e.target.value;return}if(e.target.closest('#editor-form')&&e.target.name&&editor){let k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#slug').value=editor.slug}editor[k]=e.target.value;refreshPreview()}});
document.addEventListener('change',async e=>{if(e.target.id==='sort'){sort=e.target.value;renderGrid()}if(e.target.id==='template'&&editor){editor.template=e.target.value;refreshPreview()}if(e.target.id==='code-files'&&editor?.kind==='code'){const files=[...e.target.files];try{if(files.reduce((n,f)=>n+f.size,0)>codeLimit)throw Error();const seen=new Set();const next={...editor};for(const f of files){const ext=f.name.split('.').pop().toLowerCase(),k=['html','htm'].includes(ext)?'html':ext;if(!['html','css','js'].includes(k)||seen.has(k))throw Error();seen.add(k);next[k]=await f.text()}if(codeSize(next)>codeLimit)throw Error();Object.assign(editor,next);for(const k of seen)$('#code-'+k).value=editor[k];if(editor.html)$('#live-preview').innerHTML=codeFrame(editor);toast('Code imported')}catch{toast('Choose one HTML, one CSS and one JS file, up to 500 KB total.')}e.target.value='';return}if(e.target.id==='import-file'){let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());if(!Array.isArray(imported.creations)||imported.creations.some(p=>!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.slug!=='string'||!(p.kind==='code'?typeof p.html==='string'&&codeSize(p)<=codeLimit:templates.some(t=>t.id===p.template))))throw Error();let map=new Map(data.creations.map(p=>[p.id,p]));for(let p of imported.creations)if(!map.has(p.id))map.set(p.id,p);let old=data.creations;data.creations=[...map.values()];if(storage())toast('Backup imported');else data.creations=old}catch{toast('Invalid backup file')}e.target.value=''}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='editor-form'||e.target.id==='code-form')saveEditor();if(e.target.id==='settings-form'){const f=new FormData(e.target);data.settings={...data.settings,name:String(f.get('name')||''),email:String(f.get('email')||''),domain:String(f.get('domain')||'foliohome.in')};if(storage())toast('Settings saved')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal-root').children.length)closeModal();if(e.key==='Tab'&&$('#modal-root').children.length){let f=[...$('#modal-root').querySelectorAll('button,a,input,select,textarea,summary')].filter(x=>x.getClientRects().length);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});window.addEventListener('hashchange',route);route();
if(!reduceMotion()){const intro=document.createElement('div');intro.className='opening-scene';intro.setAttribute('aria-hidden','true');intro.innerHTML='<span class="brandmark">f.</span>';document.body.append(intro);setTimeout(()=>intro.remove(),740)}

/* Delegate motion to the document so filtered, newly created and preview cards all work. */
function installSurfaceMotion(){
  const enabled=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const selector='.template,.hero-visual';
  let active=null,rect=null,frame=0,point=null;
  function reset(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;point=null;
    if(active){active.classList.remove('pointer-follow');for(const key of ['--rx','--ry','--hx','--hy','--px','--py'])active.style.removeProperty(key)}
    active=null;rect=null;
  }
  function update(){
    frame=0;if(!active||!point||!active.isConnected||!enabled.matches){reset();return}
    const x=Math.max(0,Math.min(1,(point.x-rect.left)/Math.max(1,rect.width)));
    const y=Math.max(0,Math.min(1,(point.y-rect.top)/Math.max(1,rect.height)));
    active.classList.add('pointer-follow');
    for(const [key,value] of Object.entries({'--rx':((.5-y)*12).toFixed(2)+'deg','--ry':((x-.5)*14).toFixed(2)+'deg','--hx':(x*100).toFixed(1)+'%','--hy':(y*100).toFixed(1)+'%','--px':((x-.5)*12).toFixed(2)+'px','--py':((y-.5)*12).toFixed(2)+'px'}))active.style.setProperty(key,value);
  }
  document.addEventListener('pointermove',e=>{
    if(!enabled.matches||e.pointerType==='touch')return;
    const target=e.target.closest(selector);
    if(!target){if(active)reset();return}
    if(target!==active){reset();active=target;rect=target.getBoundingClientRect()}
    point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(update);
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(active&&!active.contains(e.relatedTarget))reset()},{passive:true});
  document.addEventListener('pointercancel',reset,{passive:true});
  window.addEventListener('blur',reset);
  window.addEventListener('resize',reset,{passive:true});
  document.addEventListener('scroll',reset,{capture:true,passive:true});
  enabled.addEventListener?.('change',reset);
}
installSurfaceMotion();

// v7: duplicate, "/" to search, scroll progress, thumbnail tilt
document.addEventListener('click',e=>{const b=e.target.closest('[data-action="duplicate"]');if(!b)return;const p=data.creations.find(x=>String(x.id)===b.dataset.id);if(!p)return;const {publishedSnapshot,published,...c}=p;const n=Date.now().toString(36);data.creations.unshift({...c,id:n,name:(p.name||'Untitled')+' copy',slug:(p.slug||'portfolio').slice(0,30)+'-'+n.slice(-4)});if(storage()){renderCreations();decorate(app)}else data.creations.shift()});
document.addEventListener('keydown',e=>{const s=$('#search');if(e.key==='/'&&s&&!$('.dialog')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();s.focus()}});
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'v7bar'}));
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')'},{passive:true});
document.addEventListener('pointermove',e=>{const t=e.target.closest('.thumb');if(!t||e.pointerType!=='mouse'||reduceMotion())return;const r=t.getBoundingClientRect(),m=t.querySelector('.mini');if(!m)return;m.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*9+'deg');m.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*9+'deg')});
document.addEventListener('pointerout',e=>{const t=e.target.closest('.thumb');if(t&&!t.contains(e.relatedTarget)){const m=t.querySelector('.mini');m&&m.removeAttribute('style')}});


// sample content: [projects, services, experience, achievements]
function more(k){return {
studio:['Salt House|Art direction|Shaped a seasonal campaign for a coastal hotel|Delivered a print and digital kit;Margin Notes|Publication design|Designed a quarterly on independent culture|Set a flexible twelve-column system','Identity:Marks, type and colour that hold together everywhere;Editorial:Books and journals with a clear reading rhythm;Art direction:One visual point of view across photo and print','Junior designer, Atelier North, 2021–2024','Shortlisted, student editorial prize (sample)'],
mono:['Queue board|Backend development|Built a job queue with live status|Added retries and readable logs;Palette CLI|Tooling|Wrote a contrast checker for design tokens|Runs in any build step','Frontend:Fast, accessible interfaces in React;APIs:Typed Node services with clear docs;Data:SQL schemas and useful dashboards','Teaching assistant, Web programming lab, 2023–2024','Finalist, campus hackathon (sample)'],
brief:['Small business ledger|Analyst|Modelled monthly cash flow for a mock café|Flagged two seasonal gaps;Market entry note|Team member|Compared three regional markets|Recommended a pilot with limits','Analysis:Clean spreadsheets and clear charts;Research:Surveys, interviews and source checks;Presenting:Short decks that lead to a decision','Finance club member, Campus society, 2025–present','Best presentation, department seminar (sample)'],
frame:['','Editorial:Photo essays for print and web;Architecture:Buildings in honest light;Prints:Limited runs on matte stock','Assistant photographer, Field Studio, 2022–2024','Group show, emerging photographers (sample)'],
bold:['Loud Library|Campaign|Turned a reading week into street posters|Twelve layouts from one grid;Offbeat|Type system|Drew a display alphabet for a radio show|Used across covers and merch','Posters:Type that reads from across the street;Identity:Systems with attitude;Motion type:Words that move with the beat','Designer, Print collective, 2021–2024','Selected for a type showcase (sample)'],
quiet:['Service review|Consultant|Listened to staff and mapped handovers|Proposed three simple changes;Planning retreat|Facilitator|Guided a team through yearly priorities|Agreed one shared roadmap','Strategy:Clear choices and what to stop doing;Research:Interviews turned into findings;Facilitation:Workshops where everyone speaks','Analyst, Advisory practice, 2022–2024','Certificate in facilitation (sample)'],
paper:['Reading habits|Diary study|Tracked how people save articles|Found four repeat patterns;Form repair|Usability test|Watched eight people finish a signup|Cut the steps in half','Interviews:Open questions and careful notes;Testing:Find where people get stuck;Synthesis:Findings a team can act on','Research assistant, University lab, 2023–2024','Poster presented at a student symposium (sample)'],
signal:['Pulse Radio|Motion identity|Animated a mark that reacts to sound|Built a reusable motion kit;City Loop|Title sequence|Storyboarded a short film opener|Delivered thirty seconds of motion','Titles:Openers with rhythm;Identity:Logos designed to move;Social:Short loops for launches','Motion intern, Frame House, 2023','Selected for a student motion reel (sample)']
}[k]}
function artSvg(k,i,title){
 const c={mono:['#0e1b22','#4ff0b0','#2a5a47'],brief:['#2450d8','#ffd84d','#ffffff'],bold:['#ff5b2e','#10130a','#d8ff3e'],quiet:['#b9d08f','#203127','#e9efdf'],paper:['#f1eee8','#d92d1c','#111111'],signal:['#ff4824','#171612','#efe8db'],studio:['#be705b','#45101f','#ffeadd'],frame:['#222222','#888888','#eeeeee']}[k];
 const [bg,a,b]=c,R=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>',C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>',n=[0,1,2,3,4,5,6,7];
 let g='';
 if(k==='mono')g=R(40,40,320,220,'#071014',10)+C(60,60,5,a)+C(76,60,5,b)+n.map(j=>R(60+j*36,230-(30+(j*37+i*53)%90),22,30+(j*37+i*53)%90,b)).join('')+'<polyline fill="none" stroke="'+a+'" stroke-width="4" points="'+n.map(j=>(70+j*36)+','+(150-(j*29+i*41)%70)).join(' ')+'"/>';
 else if(k==='brief')g=R(40,36,320,228,b,18)+R(64,60,120,12,bg,6)+n.slice(0,5).map(j=>R(68+j*34,230-(40+(j*47+i*31)%100),22,40+(j*47+i*31)%100,j===(i+2)%5?a:bg,5)).join('')+'<circle cx="300" cy="140" r="38" fill="none" stroke="'+a+'" stroke-width="18" stroke-dasharray="'+(120+i*25)+' 240"/>';
 else if(k==='bold')g=n.slice(0,5).map(j=>'<text x="'+(-20-j*18)+'" y="'+(62+j*62)+'" font-family="BoldFace,Impact,sans-serif" font-size="74" fill="'+(j===2?a:'none')+'" stroke="'+a+'" stroke-width="1.5">'+(title+' '+title).toUpperCase()+'</text>').join('');
 else if(k==='quiet')g=n.map(j=>'<ellipse cx="'+(200+i*20-j*4)+'" cy="'+(150+j*5)+'" rx="'+(20+j*26)+'" ry="'+(14+j*19)+'" fill="none" stroke="'+a+'" stroke-width="1.5" transform="rotate('+(i*40+j*5)+' 200 150)"/>').join('')+C(200+i*20,150,9,a);
 else if(k==='paper')g=Array.from({length:70},(_,j)=>C(45+(j%10)*34,45+Math.floor(j/10)*35,(j*7+i*3)%11===0?11:3,(j*7+i*3)%11===0?a:b)).join('');
 else g=Array.from({length:12},(_,j)=>{const x=(j%4)*100,y=Math.floor(j/4)*100,f=[a,b,bg][(j+i)%3];return (j*3+i)%4===0?C(x+50,y+50,50,f):'<path d="M'+x+' '+y+'h100a100 100 0 0 1-100 100z" fill="'+f+'" transform="rotate('+90*((j*7+i)%4)+' '+(x+50)+' '+(y+50)+')"/>'}).join('');
 return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+R(0,0,400,300,bg)+g+'</svg>';
}

// each template builds its own About, Skills, Services and Background
function inner(k,bio,S,V,C,sec){
 const m=(a,f)=>a.map(f).join(''),d=(c,h)=>'<div class="'+c+'">'+h+'</div>',li=(a,f)=>'<ol>'+m(a,(x,i)=>'<li style="--i:'+i+'">'+f(x,i)+'</li>')+'</ol>';
 const fold=(a,b,o)=>'<details'+(o?' open':'')+'><summary>'+a+'</summary><p>'+b+'</p></details>';
 let about,skills='',serv='',back='',T;
 if(k==='studio'){T=['The studio','Disciplines','Services','Credits'];about=d('quote',bio);skills=d('say',m(S,x=>'<span>'+x+'</span>'));serv=m(V,(v,i)=>fold(v[0],v[1],!i));back=li(C,c=>'<span>'+c[1]+'</span><i></i><small>'+c[2]+'</small>')}
 else if(k==='mono'){T=['README.md','package.json','commands','git log'];about=d('pane','<p># Hello</p><p>'+bio+'</p>');skills=d('pane','{ "dependencies": {'+m(S,(x,i)=>'<p>"'+x+'": "latest"'+(i<S.length-1?',':'')+'</p>')+'} }');serv=m(V,v=>fold('$ run '+v[0].toLowerCase(),v[1]));back=li(C,c=>'<b>'+c[0].toLowerCase()+':</b> '+c[1]+'<small>'+c[2]+'</small>')}
 else if(k==='brief'){T=['Profile','Skill matrix','How I help','Timeline'];about=d('card','<p>'+bio+'</p>');skills='<table>'+m(S,x=>'<tr><th>'+x+'</th><td>✓</td></tr>')+'</table>';serv=d('flips',m(V,v=>'<div><div><h3>'+v[0]+'</h3><p>'+v[1]+'</p></div></div>'));back=li(C,c=>'<small>'+c[0]+'</small><h3>'+c[1]+'</h3><p>'+c[2]+'</p>')}
 else if(k==='frame'){T=['Behind the lens','Subjects','Commissions','Wall notes'];about=d('caption','<p>'+bio+'</p>');skills=d('edge',m(S,x=>'<span>'+x+'</span>'));serv=m(V,v=>d('row','<h3>'+v[0]+'</h3><p>'+v[1]+'</p>'));back=d('labels',m(C,c=>'<figure><b>'+c[1]+'</b><figcaption>'+c[2]+'</figcaption></figure>'))}
 else if(k==='bold'){T=['Manifesto','Toolkit','Hire me for','Ticket stubs'];about=d('shoutout','<mark>'+bio+'</mark>');skills=d('tapes',m(S,(x,i)=>'<div style="--i:'+i+'">'+'✦ '+x+'</div>'));serv=m(V,v=>d('block','<h3>'+v[0]+'</h3><p>'+v[1]+'</p>'));back=m(C,c=>d('stub','<b>'+c[0]+'</b><div><h3>'+c[1]+'</h3><p>'+c[2]+'</p></div>'))}
 else if(k==='quiet'){T=['A short letter','Expertise','Ways of working together','The path so far'];about=d('letter','<p>Hello,</p><p>'+bio+'</p><p>With care.</p>');skills=d('orbit','<div>'+m(S,(x,i)=>'<span style="--a:'+(360/S.length*i)+'deg">'+x+'</span>')+'</div>');serv=m(V,v=>fold(v[0],v[1]));back=d('path',m(C,c=>'<div><h3>'+c[1]+'</h3><p>'+c[2]+'</p></div>'))}
 else if(k==='paper'){T=['Editorial','Index','Questions','The record'];about=d('story','<aside>Filed under research</aside><p>'+bio+'</p>');skills=li(S,x=>'<span>'+x+'</span><i></i>§');serv=m(V,v=>d('qa','<h3>Need '+v[0].toLowerCase()+'?</h3><p>'+v[1]+'.</p>'));back='<table>'+m(C,c=>'<tr><th>'+c[0]+'</th><td>'+c[1]+'<br><small>'+c[2]+'</small></td></tr>')+'</table>'}
 else{T=['Who moves it','Kit','Formats','Route'];about=d('split','<p>'+bio+'</p>');skills=d('bounce',m(S,(x,i)=>'<span style="--i:'+i+'">'+x+'</span>'));serv=d('shapes',m(V,v=>'<div><h3>'+v[0]+'</h3><p>'+v[1]+'</p></div>'));back=d('rail',m(C,c=>'<div><small>'+c[0]+'</small><h3>'+c[1]+'</h3><p>'+c[2]+'</p></div>'))}
 const on=(key,i,h,has)=>has?sec(key,T[i],h):'';
 return {a:bio?sec('about',T[0],about):'',s:on('skills',1,skills,S.length),v:on('services',2,serv,V.length),c:on('cv',3,back,C.length)};
}

// A horizontal swipe changes only the featured design. Vertical drags scroll normally.
let featureTouch=null;
document.addEventListener('touchstart',ev=>{
 featureTouch=ev.touches.length===1&&ev.target.closest('.feature-preview')?ev.touches[0]:null;
},{passive:true});
document.addEventListener('touchcancel',()=>{featureTouch=null},{passive:true});
document.addEventListener('touchend',ev=>{
 if(!featureTouch)return;
 const dx=ev.changedTouches[0].clientX-featureTouch.clientX;
 const dy=ev.changedTouches[0].clientY-featureTouch.clientY;
 featureTouch=null;
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5){
  if(ev.cancelable)ev.preventDefault();
  showFeature(dx<0?1:-1);
 }
},{passive:false});
