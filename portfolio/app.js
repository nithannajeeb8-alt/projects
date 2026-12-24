'use strict';
const templates=[
{"id":"signal","name":"Signal","style":"Kinetic red","price":100,"cat":"Designer","desc":"Red and ink graphic composition with confident directional movement.","sample":{"isDemo":true,"template":"signal","tagline":"Ideas in motion.","services":"Titles | Openers with rhythm\nIdentity | Logos designed to move\nSocial | Short loops for launches","name":"Maya Chen","role":"Motion & visual designer","location":"Toronto, Canada","bio":"I explore the connection between visual identity and movement. My practice focuses on bold graphic forms, kinetic systems and memorable campaign concepts.","skills":"Motion graphics, Art direction, Storyboards, Brand identity","projects":"SHIFT / 01 | Motion concept | Developed an animated visual direction for a fictional festival | Designed a sequence of typographic compositions\nIN TRANSIT | Visual identity | Explored rhythm and directional graphic forms | Built a modular poster concept\nPulse Radio|Motion identity|Animated a mark that reacts to sound|Built a reusable motion kit\nCity Loop|Title sequence|Storyboarded a short film opener|Delivered thirty seconds of motion","experience":"Independent motion designer | Concept projects | 2024–present\nMotion intern, Frame House, 2023","awards":"Selected for a student motion reel (sample)","education":"Graphic design | Creative studies | 2023","email":"maya@example.com"}},
{"id":"plan","name":"Plan","style":"Blueprint lettering","price":50,"cat":"Student","desc":"Architecture student Architectural blueprint","sample":{"id":"plan","name":"Dev Shah","style":"Blueprint lettering","cat":"Student","sample":"Dev Shah","role":"Architecture student","tag":"Drawings for everyday life.","place":"Mumbai","bio":"I study the shared spaces between buildings. My models explore how simple changes to shade and circulation can make a street easier to use.","skills":"CAD, Model making, Site surveys","services":"Measured surveys|Plans drawn from direct observation and field notes.\nStudy models|Card models for comparing light, scale and circulation.","experience":"Intern | Civic Workshop","education":"Bachelor of Architecture | Year four","awards":"Student model exhibition","price":50,"fresh":true,"desc":"Architecture student Architectural blueprint","work":[["Courtyard 06","Housing","A shared shaded court connects six homes."],["Rain room","Pavilion","A roof that turns monsoon runoff into a public fountain."]],"template":"plan","isDemo":true,"tagline":"Drawings for everyday life.","location":"Mumbai","projects":"Courtyard 06|Housing|A shared shaded court connects six homes.|I tested three courtyard widths using a morning shadow study.\nRain room|Pavilion|A roof that turns monsoon runoff into a public fountain.|A channel around the perimeter keeps the central path dry.","email":"dev@example.com"}},
{"id":"bold","name":"Impact","style":"Acid poster","price":100,"cat":"Designer","desc":"High-energy, image-free typography for creators and art directors.","sample":{"isDemo":true,"template":"bold","tagline":"Make it loud. Make it matter.","services":"Posters | Type that reads from across the street\nIdentity | Systems with attitude\nMotion type | Words that move with the beat","name":"Sam Carter","role":"Art director & type enthusiast","location":"Melbourne, Australia","bio":"I create expressive visual systems with a focus on type, motion and bold ideas. I believe a strong concept can say more than a wall of imagery.","skills":"Typography, Campaign concepts, Motion direction, Visual identity","projects":"MAKE NOISE | Creative direction | A type-first concept for an independent music event | A flexible set of typographic compositions\nGOOD FORM | Identity system | Explored letterforms and a stripped-back visual system | Created a modular poster and campaign concept\nLoud Library|Campaign|Turned a reading week into street posters|Twelve layouts from one grid\nOffbeat|Type system|Drew a display alphabet for a radio show|Used across covers and merch","experience":"Independent art director | Concept practice | 2024–present | Campaign concepts and type systems\nDesigner, Print collective, 2021–2024","awards":"Selected for a type showcase (sample)","education":"Visual design | Creative studies | 2023","email":"sam@example.com"}},
{"id":"brief","name":"Brief","style":"Blue signature","price":50,"cat":"Student","desc":"A structured academic profile with evidence of practical work.","sample":{"isDemo":true,"template":"brief","tagline":"Curiosity, numbers, and better decisions.","services":"Analysis | Clean spreadsheets and clear charts\nResearch | Surveys, interviews and source checks\nPresenting | Short decks that lead to a decision","name":"Avery James","role":"Commerce & finance student","location":"Kochi, India","bio":"A commerce student interested in financial literacy, research and business analytics. I enjoy translating data into practical insights and collaborating on campus initiatives.","skills":"Excel, Financial analysis, Research, Presentation, Teamwork","projects":"Campus spending study | Research lead | Designed a student spending survey and organized responses | Produced an illustrative analysis and presentation\nFinancial literacy drive | Volunteer coordinator | Planned an educational activity for students | Prepared learning material and coordinated the team\nSmall business ledger|Analyst|Modelled monthly cash flow for a mock café|Flagged two seasonal gaps\nMarket entry note|Team member|Compared three regional markets|Recommended a pilot with limits","experience":"Student volunteer | Campus commerce initiative | 2026 | Research and event coordination\nFinance club member, Campus society, 2025–present","awards":"Best presentation, department seminar (sample)","education":"Bachelor of Commerce | Undergraduate studies | 2024–2027","email":"avery@example.com"}},
{"id":"paper","name":"Paper","style":"Ivory serif","price":50,"cat":"Professional","desc":"A precise, ivory editorial grid for researchers and product professionals.","sample":{"isDemo":true,"template":"paper","tagline":"Questions first. Clarity follows.","services":"Interviews | Open questions and careful notes\nTesting | Find where people get stuck\nSynthesis | Findings a team can act on","name":"Noah Ellis","role":"Product researcher","location":"Rotterdam, Netherlands","bio":"I investigate how people use products, then turn observations into clear design recommendations. I care about accessible outcomes and careful documentation.","skills":"Interviews, Usability testing, Research synthesis, Product thinking","projects":"Everyday systems | Research lead | Mapped common tasks through interviews | Presented an illustrative opportunity map\nOpen interface | Research contributor | Reviewed a prototype for usability barriers | Documented design recommendations\nReading habits|Diary study|Tracked how people save articles|Found four repeat patterns\nForm repair|Usability test|Watched eight people finish a signup|Cut the steps in half","experience":"Product researcher | Independent studies | 2024–present\nResearch assistant, University lab, 2023–2024","awards":"Poster presented at a student symposium (sample)","education":"Interaction design | Professional studies | 2023","email":"noah@example.com"}}
];
// Older drafts can still be opened, edited and exported.
const retired=[{"id":"studio","name":"Studio","retired":true},{"id":"mono","name":"Terminal","retired":true},{"id":"frame","name":"Frame","retired":true},{"id":"quiet","name":"Quiet","retired":true},{"id":"vesper","name":"Vesper","retired":true},{"id":"flux","name":"Flux","retired":true},{"id":"tide","name":"Tide","retired":true},{"id":"opal","name":"Opal","retired":true},{"id":"memo","name":"Memo","retired":true},{"id":"form","name":"Form","retired":true},{"id":"groove","name":"Groove","retired":true},{"id":"pop","name":"Bubble","retired":true},{"id":"bare","name":"Bare","retired":true}];
// Cover words, chapter order, and example content for the ten new designs.
const additions=[
 ['sprint','Sprint','Racing poster','Designer','FULL','Speed','wsvrac','Pit notes|Campaigns|Toolkit|Ways to work|Team sheet|Start here',
 'Jules Park','Sports designer','Melbourne','Built for the split second.','I design identities for teams, races and outdoor events. I start with the smallest thing a spectator needs to read, usually a number on a moving jersey.',
 'Lettering, Art direction, Apparel, Print',
 'Final lap | Race identity | I redrew the race numbers so narrow digits stayed legible on the turn. | The same numerals went onto bibs, banners and the finish clock.\nWestside | Club kit | A running club wanted a kit that felt familiar along the whole route. | Three alternating stripes mark the neighbourhood crossings.\nEarly start | Poster series | Six routes, six meeting times and one set of bold letterforms. | Every poster folds into a pocket guide.',
 'Team identity | A mark, a number system and the first set of kit graphics.\nEvent graphics | Start lines, signage and printed maps.','Designer | Track Office | 2024–present','Communication design | 2023','City relay poster selection'],
 ['muse','Muse','Cherry & rose','Photographer','Portraits','by @first','awrvsc','My approach|Sittings|Formats|Sessions|Studio notes|Book a sitting',
 'Lena Rose','Portrait photographer','Lisbon','A little room to be yourself.','Before I set up the lights, I ask people to bring something they use every day. A baker brought her apron. A pianist brought the tiny pencil he keeps behind his ear.',
 'Portraits, Film, Editorial, Casting',
 'Sunday best | Family album | Three generations chose what to wear from the same wardrobe. | We made a small accordion book for each household.\nOff stage | Artists at home | I met performers on the first morning after their shows closed. | Their handwritten notes sit beside each portrait.\nOpen late | Editorial | A series of evening sittings with neighbourhood shopkeepers. | The story ran as a foldout in a local journal.',
 'Portrait sitting | A relaxed hour in the studio or at home.\nEditorial | Location planning, casting and a final edit for print.','Independent photographer | 2022–present','Photography | Diploma','Portrait salon selection'],
 ['syntax','Syntax','Code brackets','Developer','<build>','@name','wsarvc','Readme|Releases|Stack|Collaborate|Change log|Get in touch',
 'Dev Sen','Frontend engineer','Kochi','Make the fast path accessible.','I build small tools for people who spend all day in a browser. I test with a keyboard first, then with touch and a slow connection.',
 'TypeScript, CSS, Svelte, Testing',
 'Keymap | Interface library | I mapped the shortcuts across three writing tools. | A searchable palette now explains each command in context.\nDock | Browser extension | A tab organiser for long research sessions. | Saved sets reopen in the same reading order.\nLocal first | Prototype | I tested the editor on an unreliable train connection. | Pending edits stay visible until the connection returns.',
 'Interfaces | Prototyping and production development.\nAudits | Keyboard journeys and page performance.','Frontend engineer | Dockyard | 2024–present','Computer applications | 2023','Community project showcase'],
 ['edition','Edition','Newspaper serif','Professional','The Edit','Written by @name','wavs rc','Byline|Features|Beats|Assignments|Masthead|Letters',
 'Nora James','Writer & editor','London','Follow the small story.','I report on the places where people work, eat and meet. My favourite stories usually start with an unfamiliar sound or a handwritten notice in a window.',
 'Reporting, Interviews, Essays, Editing',
 'The night route | City desk | I rode the last bus for a month and met the people who keep the service moving. | Their conversations became a three-part feature.\nA table for one | Food column | Five diners shared their rituals for eating alone. | The printed piece includes a map of their favourite seats.\nQuiet hours | Culture | A library opens an hour early for visitors who prefer silence. | I followed the morning shift from the first key turn.',
 'Reporting | Profiles and long-form features.\nEditing | Structural edits and line-by-line polish.','Features editor | Borough Review | 2023–present','English literature | BA','Regional writing shortlist'],
 ['split','Split','Two-tone modernist','Designer','Design','Systems','swavrc','Principles|Case studies|Practice|Partnerships|Background|Let’s talk',
 'Ari Wells','Product designer','Amsterdam','One language across products.','I help small design teams agree on the details that keep changing from screen to screen. I work alongside engineers to turn those decisions into working components.',
 'Prototyping, UI design, Accessibility, Documentation',
 'Common ground | Component library | We audited six versions of the same checkout. | One shared flow now supports all six storefronts.\nSignal box | Operations | I observed dispatchers using a crowded live queue. | Time-sensitive actions moved to a dedicated keyboard path.\nPlain text | Content design | I rewrote the labels for a complex settings panel. | Participants could locate controls using their own vocabulary.',
 'System review | A map of inconsistencies and their impact.\nComponent sprint | Design, implementation notes and a tested prototype.','Product designer | Common Studio | 2022–present','Interaction design | 2021','Open design contributor'],
 ['velvet','Velvet','Midnight metallic','Professional','COLLECTION','@name','avwsrc','Atelier|Collections|Materials|Commissions|Exhibitions|Enquiries',
 'Mira Vale','Textile artist','Jaipur','Light caught in thread.','I weave with cotton, silk and fine metallic yarn. A sample stays by the window for a week before I decide which side should face the room.',
 'Weaving, Dyeing, Textile design, Installation',
 'After dusk | Woven installation | A narrow silver thread moves across a field of indigo cotton. | The pattern appears as visitors walk past the piece.\nSoft architecture | Interior textile | I developed a set of pleated panels for a reading room. | Each panel can be turned to change the light.\nEmber | Colour study | I tested plant dyes on the same warp at three temperatures. | The finished swatches are bound as a studio reference.',
 'Interiors | Woven panels made to fit a particular room.\nExhibitions | Site visits, material tests and installation.','Independent weaver | 2021–present','Textile design | BDes','Annual textile exhibition'],
 ['echo','Echo','Layered type','Student','ECHO','@name','awsvrc','Introduction|Experiments|Skills|Open for|Education & roles|Say hello',
 'Kai Reed','Visual communication student','Toronto','Learning through repetition.','I explore how the same word changes when it is printed twice, read aloud or held on screen for an extra second. Most of these experiments started as one-day class exercises.',
 'Type design, Motion, Screen printing, Layout',
 'Overprint | Print lab | I shifted the second colour a little further on every print. | Twelve proofs became a flipbook about registration.\nSecond hand | Motion study | A word changes width each time the second hand moves. | The final loop runs for one minute.\nRead again | Publication | Two readers annotated the same short story. | A folded page lets you compare their notes.',
 'Internships | Type, print and editorial studios.\nCollaborations | Posters and motion studies for campus events.','Print lab assistant | 2025–present','Visual communication | Year three','Student print showcase'],
 ['cloister','Cloister','Gothic blackletter','Designer','Black Ink','@name','arwsvc','Preface|Bindings|Tools|Commissions|Apprenticeship|Correspondence',
 'Iris Bell','Bookbinder','Edinburgh','I bind books by hand.','A book opens a little differently after it has been read a hundred times. I look for those soft spots along the spine and corners before I replace a thread or mend a page.',
 'Gold tooling, Marbling, Letterpress, Sewing',
 'Botanical atlas | Conservation | A field guide came in with wildflowers still tucked between its pages. | I sewed the loose sections back in and added a pocket for the pressed leaves.\nThe rook | Private press | A series of short fables needed a cover that felt like the woodcuts inside. | I cut a single brass stamp for all forty copies.\nHome letters | Family archive | Two sisters brought me a parcel of letters in three sizes. | Folded guards let the pages turn without touching the ink.',
 'Restoration | A condition report and a plan for careful repairs.\nFine binding | A cloth or leather case for a favourite book.','Bench binder | North Press | 2023–present','Book arts | 2022','Guild exhibition selection'],
 ['phase','Phase','Cyberpunk display','Developer','SHIFT','@name','swarvc','Operator|Simulations|Loadout|Open channels|Logbook|Connect',
 'Ren Kato','Creative coder','Osaka','I write code for the stage.','My work starts in an empty theatre with a laptop and a roll of tape. I build tools that let dancers change the patterns on the wall with their own movement.',
 'WebGL, GLSL, TouchDesigner, JavaScript',
 'Afterimage | Stage projection | A solo dancer leaves a trail that lingers for three beats. | A single control lets the operator change the decay at each venue.\nTwin cities | Installation | Two rooms share the same horizon through a live data feed. | A visitor moving in one room shifts the light in the other.\nGridlock | Browser study | I mapped keyboard pressure to a field of bright tiles. | The experiment became a playable backdrop for a live set.',
 'Live systems | Rehearsal tools and projection controls.\nWeb experiments | Interactive scenes designed for the browser.','Visual programmer | East Hall | 2024–present','Media arts | BFA','New media residency'],
 ['margin','Margin','Handwritten notebook','Student','Field notes','@name','awsrvc','On foot|Observations|Methods|Next steps|Studies|Write to me',
 'Anya Das','Urban design student','Kozhikode','I study cities at walking speed.','On my way to class I mark the places where people stop. A patch of shade, a tea stall or a wide step can turn a shortcut into a place to stay.',
 'Mapping, Interviews, Model making, Writing',
 'The shade line | Street study | I traced the shadow of the market roof at different times of day. | My map shows where the queue moves after lunch.\nSix steps | Field survey | Neighbours measured the steps where they sit together every evening. | We made a set of cardboard models for the ward meeting.\nBetween buses | Seminar | Commuters marked their walks between two bus stops. | The paths converged on a narrow lane missing from the published map.',
 'Fieldwork | Neighbourhood walks and observation logs.\nInternship | Available for summer research and public space projects.','Research assistant | City Lab | 2026','Urban design | Year two','Campus mapping grant']
];
const key='foliohome.v1';const $=s=>document.querySelector(s);const app=$('#app');const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const slugify=v=>String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50);
let data;try{data=JSON.parse(localStorage.getItem(key))||{}}catch{data={}}if(!Array.isArray(data.creations))data.creations=[];if(!data.settings)data.settings={name:'',email:'',domain:'foliohome.in',renewal:true};let filter='All',query='',sort='recommended',editor=null,toastTimer,focusBefore;
function applyTheme(){document.documentElement.dataset.theme=data.settings.theme==='light'?'light':'dark'}applyTheme();
const getT=id=>templates.find(t=>t.id===id)||retired.find(t=>t.id===id)||templates[0];const storage=()=>{try{localStorage.setItem(key,JSON.stringify(data));return true}catch{toast('Storage is full or unavailable. Export a backup before continuing.');return false}};function toast(txt){$('#toast').textContent=txt;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
const searchIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>';
const icons={home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',creations:'M4 4h16v16H4z M4 9h16 M9 9v11',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',new:'M12 5v14M5 12h14',preview:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',edit:'M4 20l4-1 12-12-4-4L4 15z M14 5l4 4',delete:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7',export:'M12 3v12m-4-4 4 4 4-4 M4 16v5h16v-5',desktop:'M3 4h18v12H3z M8 21h8m-4-5v5',mobile:'M7 2h10v20H7z M11 18h2',close:'M6 6l12 12M18 6 6 18',view:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'};
const icon=k=>icons[k]?'<svg class="ui-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>':'';
function decorate(root=document){root.querySelectorAll('[data-nav],button[data-action]').forEach(el=>{if(el.querySelector('.ui-icon')||el.classList.contains('feature-preview')||el.classList.contains('thumb')||el.classList.contains('avatar'))return;const k=el.dataset.nav||({use:'new', 'cancel-edit':'close','export-editor':'export','confirm-delete':'delete'}[el.dataset.action]||el.dataset.action);if(!icons[k])return;el.innerHTML=icon(k)+el.innerHTML.replace(/^\s*[＋✕]\s*/,'');if(el.dataset.action==='close'&&el.classList.contains('icon-btn'))el.innerHTML=icon('close')})}
// Each edition has its own cover, chapter order and project format.
const editions={
 studio:['Creative','Portfolio','Burgundy script','awsvrc','The studio|Selected work|Disciplines|Commissions|Credits|Let’s create'],
 paper:['PORTFOLIO','Creative','Ivory serif','aswrvc','Editorial|Studies|Methods|Questions|Record|Write to me'],
 brief:['PORTFOLIO','@name','Blue signature','arwsvc','Profile|Project files|Skills|Areas of focus|Academic record|Get in touch'],
 frame:['Still','Moments','Silver gelatin','wasvrc','Behind the lens|The series|Subjects|Commissions|Exhibitions & study|Enquiries'],
 mono:['@name','_dev','Terminal type','awsrvc','README.md|projects/|package.json|commands|git log|connect.sh'],
 bold:['@first','@last','Acid poster','wsarvc','Manifesto|The work|Toolkit|Hire me for|On record|Say hello!'],
 quiet:['@name','In practice','Forest letterpress','avwsrc','A short letter|Case notes|Expertise|How I can help|The path so far|Begin a conversation'],
 signal:['Moving','type.','Kinetic red','wvasrc','Who moves it|Sequence|Kit|Formats|Route|Roll credits'],
 vesper:['Nocturne','by @first','Gothic manuscript','awsrvc','Prologue|Chapters|Craft|Commissions|Chronicle|Send a letter'],
 flux:['@first','@last','Cyberpunk','swarvc','Operator|Build log|Stack|Modes|History|Connect'],
 tide:['Between','the tides','Coastal poetry','wavsrc','Field notes|Photo essays|Practice|Assignments|Exhibitions & study|Correspondence'],
 opal:['@name','Portfolio','Art Deco','awvsrc','The practice|Collection|Materials & methods|Consultations|Credentials|Appointments'],
 memo:['My little','portfolio','Ink notebook','awsvrc','A bit about me|Things I made|Pencil case|Let’s collaborate|Scrapbook|Write to me'],
 form:['Form','& Type','Bauhaus type','wsavrc','Statement|Projects|Skills|Services|Background|Contact'],
 groove:['@first','@last','Retro liner notes','warsvc','Liner notes|Tracklist|Skills|Sessions|Credits|Bookings'],
 plan:['WORKS','@name','Blueprint lettering','awrvsc','Design brief|Drawings|Tools|Scope|Record|Contact'],
 pop:['Hello!','I’m @first','Y2K candy','swavrc','Meet the artist|Playground|Favourites|Commissions|Milestones|Say hi!'],
 bare:['@name','@role','Minimal résumé','arwsvc','About|Selected work|Skills|Availability|Experience & study|Contact']
};
for(const [id,name,style,cat,line1,line2,order,labels,author,role,location,tagline,bio,skills,projects,services,experience,education,awards] of additions){
 editions[id]=[line1,line2,style,order,labels];
 const sample={isDemo:true,template:id,name:author,role,location,tagline,bio,skills,projects,services,experience,education,awards,email:author.split(' ')[0].toLowerCase()+'@example.com'};
 templates.push({id,name,style,cat,desc:role,price:50,fresh:true,sample});
}
const typeOrder=templates.map(t=>t.id);
function choices(p){
 const t=getT(p.template);
 return t.retired?[{...t,name:t.name+' (existing draft)'},...templates]:templates;
}
function coverWords(p){
 const [first,second]=editions[getT(p.template).id];
 const name=(p.name||'Your Name').trim(),words=name.split(/\s+/);
 const defaults=s=>s.replace(/@(name|role|first|last)/g,(_,key)=>({name,role:p.role||'Portfolio',first:words[0],last:words.slice(1).join(' ')||'Portfolio'})[key]);
 return [String(p.coverTitle||'').trim()||defaults(first),String(p.coverNote||'').trim()||defaults(second)];
}
function mini(t,p){return '<div class="mini shot"><div inert aria-hidden="true">'+portfolio(p||demo(t),false,true).replace(/ id="[^"]*"/g,'')+'</div></div>'}
function portfolio(p,full=false,miniature=false){
 const k=getT(p.template).id,uid='pf-'+slugify(p.slug||'sample')+'-';
 const name=esc(p.name||'Your Name'),role=esc(p.role||'Your professional title'),place=esc(p.location),bio=esc(p.bio),tag=esc(p.tagline);
 const [,,style,order,labels]=editions[k],titles=labels.split('|');
 const [a,b]=coverWords(p).map(esc);
 const num=i=>String(i+1).padStart(2,'0');
 const join=(rows,fn)=>rows.map(fn).join('');
 const go=(id,title)=>'<a data-port-anchor href="#'+uid+id+'">'+title+'</a>';
 const split=row=>row.split('|').map(v=>v.trim());
 const projects=listLines(p.projects),skills=String(p.skills||'').split(/[,\n]/).map(v=>esc(v.trim())).filter(Boolean),services=listLines(p.services);
 const mail=p.email?'<a href="mailto:'+esc(p.email)+'">'+esc(p.email)+'</a>':'';
 const links=mail+link(p.resume,'Résumé')+link(p.linkedin,'LinkedIn')+link(p.website,'Website');
 const cv=[['Experience',p.experience],['Education',p.education],['Recognition',p.awards]].flatMap(([type,rows])=>listLines(rows).map(row=>[type,...split(row).map(esc)]));
 const nav=(bio||tag?go('about','About'):'')+(projects.length?go('work','Work'):'')+(links?go('contact','Contact'):'');
 const cover=`<header class="cover" id="${uid}top"><div class="topline"><span>${name}</span><nav>${nav}</nav></div>
 <h1 class="headline"><span class="line main"><span>${a}</span></span> <span class="line note"><span>${b}</span></span></h1>
 <div class="bottomline"><span>${role}</span><span>${place}</span>${mail||''}</div></header>`;
 const wrap=s=>`<div data-edition="${k}" class="nf nf-${k}">${cover}${s}</div>`;
 if(miniature)return wrap('');
 const div=(cls,s)=>s?'<div class="'+cls+'">'+s+'</div>':'';
 const paragraph=x=>x?'<p>'+x+'</p>':'';
 const pieces=join(projects,(row,i)=>{
   const [h,r,pr,out,url]=split(row);
   const title='<h3>'+esc(h||'Project')+'</h3>',job=r?'<small>'+esc(r)+'</small>':'';
   const desc=paragraph(esc(pr))+paragraph(esc(out))+link(url,'View project ↗');
   const n=num(i),badge=s=>'<b class="number">'+s+'</b>';
   const heading=div('subject',title+job),text=div('prose',desc);
   let content;
   switch(k){
   case 'studio':content=badge('№ '+n)+div('subject',job+title)+text;break;
   case 'paper':content=badge('§ '+n)+heading+text;break;
   case 'brief':content=badge('File '+n)+heading+div('prose',paragraph(esc(pr))+(out?'<strong>'+esc(out)+'</strong>':'')+link(url,'View file ↗'));break;
   case 'frame':content=badge('Plate '+n)+title+div('caption',job+desc);break;
   case 'mono':return '<details class="piece"'+(!i?' open':'')+'><summary>~/'+esc(h)+'</summary>'+job+text+'</details>';
   case 'bold':content=badge(n+'/')+title+div('caption',job+desc);break;
   case 'quiet':content=badge('Case '+n)+heading+text;break;
   case 'signal':content=badge('CUT / '+n)+heading+text;break;
   case 'vesper':content=badge('Chapter '+(['I','II','III','IV','V','VI'][i]||n))+title+job+text;break;
   case 'flux':content=badge('BLD_'+n)+heading+text;break;
   case 'tide':content=badge(n)+div('subject',job+title)+text;break;
   case 'opal':content=badge('◆ '+n+' ◆')+heading+text;break;
   case 'memo':content=badge('p. '+n)+title+job+desc;break;
   case 'form':content=badge(n)+heading+text;break;
   case 'groove':content=badge((i%2?'B':'A')+num(Math.floor(i/2)))+div('track',heading+text);break;
   case 'plan':content=badge('FIG. '+n)+div('subject',job+title)+text;break;
   case 'pop':content=badge('✧ '+n)+heading+text;break;
   case 'cloister':content=div('spine',badge('Vol. '+n)+job)+title+text;break;
   case 'phase':content=div('channel',badge('CH_'+n)+job)+div('output',title+text);break;
   case 'margin':content=div('tab',badge('Note '+n)+job)+div('memo',title+text);break;
   case 'sprint':content=badge('Heat '+n)+div('race',heading+text);break;
   case 'muse':content=badge('Sitting '+n)+title+div('portrait',job+desc);break;
   case 'syntax':return '<details class="piece"'+(!i?' open':'')+'><summary>'+badge('v.'+n)+esc(h||'Project')+'</summary>'+job+text+'</details>';
   case 'edition':content=div('byline',badge('No. '+n)+job)+title+text;break;
   case 'split':content=div('panel',badge(n)+title)+div('opposite',job+desc);break;
   case 'velvet':content=badge('Collection '+n)+heading+text;break;
   case 'echo':content=badge('Study '+n)+heading+text;break;
   case 'bare':content=heading+text;break;
   }
   return '<article class="piece">'+content+'</article>';
 });
 const lead=tag?'<blockquote>'+tag+'</blockquote>':'';
 const about=(k==='quiet'?paragraph('Hello,'):'')+paragraph(bio)+(k==='quiet'||k==='memo'?'<em class="signed">'+name+'</em>':'');
 const craft=join(skills,(skill,i)=>'<li><small>'+num(i)+'</small><span>'+skill+'</span></li>');
 const offer=join(services,(row,i)=>{
  const [label,...detail]=split(row),d=esc(detail.join(' · '));
  if(['studio','quiet','flux','muse','split'].includes(k)&&d)return '<details class="offer"'+(i?'':' open')+'><summary>'+esc(label)+'</summary>'+paragraph(d)+'</details>';
  return '<div class="offer"><small>'+num(i)+'</small><h3>'+esc(label)+'</h3>'+paragraph(d)+'</div>';
 });
 const record=join(cv,([type,head,...rest])=>'<div class="entry"><small>'+type+'</small><strong>'+head+'</strong>'+paragraph(rest.join(' · '))+'</div>');
 const tools=k==='signal'&&projects.length>1?'<div class="reel-tools"><button type="button" data-step="-1" aria-label="Previous project">←</button><button type="button" data-step="1" aria-label="Next project">→</button></div>':'';
 const content={a:lead+(bio?div('letter',about):''),w:tools+div('pieces',pieces),s:craft?'<ol>'+craft+'</ol>':'',v:div('offers',offer),r:div('record',record),c:div('links',links)};
 const ids={a:'about',w:'work',s:'skills',v:'services',r:'cv',c:'contact'};
 const sequence=[...order.replace(/\s/g,'')].filter(key=>content[key]);
 const body=join(sequence,(key,i)=>{
   const id=ids[key],heading=titles['awsvrc'.indexOf(key)];
   return `<section class="s s-${id}" id="${uid+id}"><div class="chapter"><small>${num(i)}</small><h2>${heading}</h2></div><div class="matter">${content[key]}</div></section>`;
 });
 return wrap(body+'<footer><span>© '+new Date().getFullYear()+' '+name+(p.isDemo?' · Fictional portfolio':'')+'</span>'+go('top','Back to top ↑')+'</footer>');
}
function card(t){return '<article class="template '+(t.fresh?'is-new':'')+'"><button class="thumb" data-action="preview" data-id="'+t.id+'" aria-label="Preview '+esc(t.name)+'">'+mini(t)+'</button><div class="meta"><div class="meta-line"><h3>'+esc(t.name)+'</h3><span class="price">₹'+t.price+'/yr</span></div><p>'+esc(t.cat)+' · '+esc(t.style)+'</p><div class="actions"><button class="btn" data-action="preview" data-id="'+t.id+'">Preview</button><button class="btn black" data-action="use" data-id="'+t.id+'">Use template</button></div></div></article>'}
let featureIndex=0;
const picks=typeOrder;
function showFeature(dir=0){
 const card=$('.feature-preview');
 if(!card)return;
 featureIndex=(featureIndex+dir+picks.length)%picks.length;
 const t=getT(picks[featureIndex]);
 card.dataset.id=t.id;
 card.setAttribute('aria-label','Preview '+t.name);
 card.innerHTML=mini(t);fitCards(card);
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

function renderHome(){app.innerHTML='<div class="wrap"><section class="hero"><div class="hero-copy"><div class="edition-tag"><i></i> 15 typographic portfolios</div><h1>Your work.<br>Your style.</h1><p>Start with a template or bring your own code. Make it yours and export a complete website.</p><div class="hero-buttons"><button class="btn black" data-action="new">Create portfolio</button><button class="btn" data-action="browse">Explore ↓</button></div></div><div class="showcase"><button class="feature-preview" data-action="preview"></button><div class="showcase-row"><span id="featured-label" aria-live="polite"></span><button class="round" data-action="feature" data-step="-1" aria-label="Previous featured design">←</button><button class="round" data-action="feature" data-step="1" aria-label="Next featured design">→</button></div></div></section><div class="sectionhead"><div><h2>Explore templates</h2><p id="result-count" role="status"></p></div><label class="searchbar">'+searchIcon+'<input id="search" type="search" placeholder="Search templates" aria-label="Search templates" value="'+esc(query)+'"></label></div><div class="filters"><div class="pills" aria-label="Filter templates">'+['All','New','Student','Designer','Developer','Photographer','Professional'].map(c=>'<button class="pill '+(filter===c?'active':'')+'" data-action="filter" data-id="'+c+'" aria-pressed="'+(filter===c)+'">'+c+'</button>').join('')+'</div><label class="sort">Sort by <select id="sort"><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Name: A–Z</option></select></label></div><div id="template-grid" class="grid" aria-live="polite"></div></div>';$('#sort').value=sort;showFeature();renderGrid()}
function renderGrid(){let arr=templates.filter(t=>(filter==='All'||filter==='New'&&t.fresh||t.cat===filter)&&[t.name,t.cat,t.style,t.desc].join(' ').toLowerCase().includes(query.toLowerCase().trim()));$('#result-count').textContent=arr.length+' of '+templates.length+' designs';
if(sort==='recommended')arr.sort((a,b)=>typeOrder.indexOf(a.id)-typeOrder.indexOf(b.id));
if(sort==='low')arr.sort((a,b)=>a.price-b.price);if(sort==='high')arr.sort((a,b)=>b.price-a.price);if(sort==='az')arr.sort((a,b)=>a.name.localeCompare(b.name));$('#template-grid').innerHTML=arr.length?arr.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No templates found</h3><p>Try a different search or filter.</p><button class="btn" data-action="reset-filter">Clear filters</button></div>';decorate($('#template-grid'));revealCards($('#template-grid'))}
function creationCard(p){const custom=p.kind==='code',name=esc(p.name||'Untitled portfolio'),id=esc(p.id),published=!!p.publishedSnapshot;return '<article class="template creation-card"><button class="thumb" data-action="view" data-id="'+id+'" aria-label="Preview '+name+'">'+(custom?'<div class="code-thumbnail"><span>&lt;/&gt;</span><strong>'+name+'</strong><small>Custom HTML portfolio</small></div>':mini(getT(p.template),p))+'</button><div class="meta"><div class="meta-line"><h3>'+name+'</h3><span class="creation-status '+(published?'published':'')+'">'+(published?'Published locally':'Draft')+'</span></div><p>'+esc(custom?'Custom code':getT(p.template).name+' template')+'</p><div class="creation-url">'+(published?'#portfolio/'+esc(p.publishedSnapshot.slug):'Address: '+esc(p.slug))+'</div><div class="actions"><button class="btn" data-action="edit" data-id="'+id+'">Edit</button><button class="btn" data-action="view" data-id="'+id+'">Preview</button><button class="icon-btn" data-action="delete" data-id="'+id+'" aria-label="Delete '+name+'">Delete</button><button class="btn" data-action="duplicate" data-id="'+id+'">Duplicate</button></div><div class="actions publish-actions"><button class="btn black" data-action="publish-draft" data-id="'+id+'">'+(published?'Republish locally':'Publish locally')+'</button>'+(published?'<button class="btn" data-action="open-published" data-id="'+id+'">Open</button><button class="btn" data-action="unpublish" data-id="'+id+'">Unpublish</button>':'')+'</div></div></article>'}
function renderCreations(){app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>Your creations</h1><p>Choose how to build your portfolio, or manage existing work.</p></div></div><div class="creation-options"><button class="creation-option" data-action="choose-template"><div class="option-mark option-templates"><i></i><i></i><i></i></div><h2>Choose from templates</h2><p>Pick a design, personalize your details and preview it.</p><span class="btn black">Browse templates</span></button><button class="creation-option" data-action="new-code"><div class="option-mark option-code">&lt;/&gt;</div><h2>Upload code</h2><p>Use your own HTML, CSS and JavaScript to build a custom portfolio.</p><span class="btn black">Create from code</span></button></div><div class="sectionhead"><div><h2>My portfolios</h2><p>Drafts and local published snapshots. Export HTML for external hosting.</p></div></div>'+(data.creations.length?'<div class="grid">'+data.creations.map(creationCard).join('')+'</div>':'<div class="empty"><div class="empty-symbol">▤</div><h3>No portfolios yet</h3><p>Choose either creation method above to get started.</p></div>')+'</div>'}
function renderSettings(){const s=data.settings;app.innerHTML='<div class="wrap settings"><div class="page-title"><div><h1>Settings</h1><p>Manage your profile and studio preferences.</p></div></div><section class="setting-card appearance-card"><h2>Appearance</h2><p>Choose the studio theme. Portfolio templates keep their own design.</p><div class="theme-options"><button class="theme-option" data-action="theme" data-id="dark" aria-pressed="'+(s.theme!=='light')+'"><span class="theme-swatch swatch-dark"><i></i><b></b></span><span>Dark</span></button><button class="theme-option" data-action="theme" data-id="light" aria-pressed="'+(s.theme==='light')+'"><span class="theme-swatch swatch-light"><i></i><b></b></span><span>Light</span></button></div></section><form id="settings-form"><section class="setting-card"><h2>Profile</h2><p>Personal details used when you create a portfolio.</p><div class="fields"><div class="field"><label for="setting-name">Full name</label><input id="setting-name" name="name" value="'+esc(s.name)+'" placeholder="Your name"></div><div class="field"><label for="setting-email">Email</label><input id="setting-email" name="email" type="email" value="'+esc(s.email)+'" placeholder="you@example.com"></div></div><button class="btn black" type="submit">Save preferences</button></section><section class="setting-card"><h2>Publishing preferences</h2><p>Set the domain displayed in the portfolio editor. Live domain routing is not connected in this preview.</p><div class="field"><label for="setting-domain">Portfolio domain</label><input id="setting-domain" name="domain" value="'+esc(s.domain)+'" placeholder="foliohome.in" pattern="[A-Za-z0-9.-]+"></div><button class="btn" type="submit">Save domain</button></section></form><section class="setting-card"><h2>Account & billing</h2><p>This preview uses local storage. Google sign-in, payment verification and subscription management will be connected in the production backend.</p></section><section class="setting-card"><h2>Data & backup</h2><p>Export creations or import a previously exported studio backup.</p><div class="actions"><button class="btn" data-action="backup">Export backup</button><button class="btn" data-action="import">Import backup</button><input hidden type="file" id="import-file" accept="application/json,.json"></div></section></div>'}
const listLines=v=>String(v||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
function validLink(v){try{let u=new URL(String(v));return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(v,label){const url=validLink(v);return url?'<a class="port-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':''}
function optionalField(p,k,label,placeholder='',type='text',area=false){return '<div class="field"><label for="'+k+'">'+label+'</label>'+(area?'<textarea id="'+k+'" name="'+k+'" maxlength="3500" placeholder="'+esc(placeholder)+'">'+esc(p[k])+'</textarea>':'<input id="'+k+'" name="'+k+'" type="'+type+'" maxlength="500" placeholder="'+esc(placeholder)+'" value="'+esc(p[k])+'">')+'</div>'}
function extendedFields(p){return '<details class="form-group" open><summary>Professional background</summary>'+optionalField(p,'tagline','Tagline','A short statement')+optionalField(p,'services','Services or focus areas','Title | Description (one per line)','text',true)+optionalField(p,'location','Location','City, country')+optionalField(p,'skills','Skills','Communication, Excel, Python…','text',true)+optionalField(p,'experience','Experience','Role | Organization | Dates | Contribution','text',true)+optionalField(p,'education','Education','Degree | Institution | Year','text',true)+optionalField(p,'awards','Certifications & achievements','Certification | Issuer | Year','text',true)+'</details><details class="form-group"><summary>Links</summary>'+optionalField(p,'resume','Résumé / CV URL','https://…','url')+optionalField(p,'linkedin','LinkedIn URL','https://…','url')+optionalField(p,'website','Website URL','https://…','url')+'</details>'}
function renderEditor(){const p=editor;app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>'+esc(p.id?'Edit portfolio':'Create portfolio')+'</h1><p>Make this design yours. Preview changes as you type.</p></div><button class="btn" data-action="cancel-edit">Back</button></div><div class="editor"><form id="editor-form" class="editor-panel"><h2>Portfolio details</h2><div class="field"><label for="template">Template</label><select name="template" id="template">'+choices(p).map(t=>'<option value="'+t.id+'" '+(t.id===p.template?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>'+coverFields(p)+'<div class="field"><label for="name">Full name</label><input required maxlength="70" id="name" name="name" placeholder="Your name" value="'+esc(p.name)+'"></div><div class="field"><label for="slug">Portfolio address</label><input required maxlength="50" pattern="[a-z0-9]+(-[a-z0-9]+)*" id="slug" name="slug" placeholder="your-name" value="'+esc(p.slug)+'"><span style="font-size:12px;color:#777" id="url-preview"></span></div><div class="field"><label for="role">Professional title</label><input id="role" name="role" maxlength="100" placeholder="Designer, student, developer…" value="'+esc(p.role)+'"></div><div class="field"><label for="bio">About you</label><textarea id="bio" name="bio" maxlength="2400" placeholder="Write a short introduction">'+esc(p.bio)+'</textarea></div><div class="field"><label for="projects">Projects & achievements</label><textarea id="projects" name="projects" maxlength="2000" placeholder="Title | Role | Process | Outcome | Project URL">'+esc(p.projects)+'</textarea><small>One project per line. Use | between optional details.</small></div>'+extendedFields(p)+'<div class="field"><label for="email">Public contact email (optional)</label><input id="email" type="email" name="email" value="'+esc(p.email)+'"></div><div class="editor-actions"><button type="submit" class="btn">Save portfolio</button><button type="button" class="btn black" data-action="publish-editor">Publish locally</button><button type="button" class="btn" data-action="export-editor">Export HTML</button></div><div class="notice">Drafts are saved on this browser. Export a standalone HTML file to host independently. Local publishing creates a snapshot in this browser. Public hosting and billing are not connected.</div></form><section class="editor-preview"><div class="preview-toolbar"><span>Live preview</span><div><button class="btn" data-action="desktop">Desktop</button> <button class="btn" data-action="mobile">Mobile</button></div></div><div id="live-preview" class="preview-shell"></div></section></div></div>';refreshPreview();decorate(app)}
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
function coverFields(p){
 const fields=['coverTitle','coverNote'].map((field,i)=>`<div class="field">
  <div class="cover-row"><label for="${field}">${i?'Second line':'Main title'}</label>
  <button class="cover-reset" type="button" data-reset="${field}">Reset</button></div>
  <input type="text" name="${field}" id="${field}" maxlength="64" autocomplete="off" value="${esc(coverWords(p)[i])}">
 </div>`).join('');
 return '<section class="cover-controls"><h3>Cover title</h3><div id="cover-sample" aria-hidden="true"></div>'+fields+'<small>Both lines are editable. Reset restores the template wording.</small></section>';
}
document.addEventListener('click',ev=>{
 const reset=ev.target.closest('[data-reset]');
 const line=ev.target.closest('#live-preview .line');
 if(!editor||editor.kind==='code'||(!reset&&!line))return;
 const key=reset?.dataset.reset||(line.matches('.main')?'coverTitle':'coverNote');
 const input=document.getElementById(key);
 if(reset){delete editor[key];refreshPreview()}
 input.focus({preventScroll:true});input.select();
 input.scrollIntoView({block:'nearest',behavior:reduceMotion()?'instant':'smooth'});
});
document.addEventListener('keydown',ev=>{
 if(ev.target.matches('#live-preview .line')&&['Enter',' '].includes(ev.key)){ev.preventDefault();ev.target.click()}
});
document.addEventListener('focusout',ev=>{
 if(!editor||!ev.target.matches('#coverTitle,#coverNote'))return;
 const key=ev.target.name;
 if(!ev.target.value.trim()){
  delete editor[key];ev.target.value=coverWords(editor)[key==='coverNote'?1:0];
 }
});
function refreshPreview(){
 if(!editor||!$('#live-preview'))return;
 const values=coverWords(editor);
 const defaults=coverWords({...editor,coverTitle:'',coverNote:''});
 ['coverTitle','coverNote'].forEach((field,i)=>{
   const input=$('#'+field);
   if(!input)return;
   input.placeholder=defaults[i];
   if(input!==document.activeElement)input.value=values[i];
 });
 const preview=$('#live-preview');
 const current={...editor,isDemo:false};
 const oldTop=preview.querySelector('.nf')?.scrollTop||0;
 preview.innerHTML=portfolio(current);
 preview.querySelectorAll('.line').forEach((line,i)=>{
  line.tabIndex=0;line.setAttribute('role','button');
  line.title=i?'Edit second line':'Edit main title';
  line.setAttribute('aria-label',line.title+' — '+values[i]);
 });
 revealPortfolio(preview);
 if(!document.activeElement.matches('#coverTitle,#coverNote,#template'))preview.querySelector('.nf').scrollTop=oldTop;
 const sample=$('#cover-sample');
 if(sample){sample.innerHTML=mini(getT(current.template),current);fitCards(sample)}
 $('#url-preview').textContent=(data.settings.domain||'foliohome.in')+'/'+(editor.slug||'your-name');
}
matchMedia('(max-width:900px)').addEventListener('change',()=>fitCards($('#cover-sample')));
function start(t){editor={id:null,template:t||templates[0].id,name:data.settings.name||'',slug:slugify(data.settings.name||''),role:'',bio:'',projects:'',email:data.settings.email||''};if(location.hash==='#editor')route();else location.hash='editor'}
let modalEpoch=0,portfolioObserver;
function openModal(t,body,buttons='',small=false){modalEpoch++;portfolioObserver?.disconnect();focusBefore=document.activeElement;$('#modal-root').innerHTML='<div class="dialog-backdrop" data-action="close-backdrop"><section class="dialog '+(small?'small-dialog':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(t)+'">'+(small?'<h2>'+esc(t)+'</h2>':'<div class="dialog-head"><h2>'+esc(t)+'</h2><button class="icon-btn" data-action="close" aria-label="Close preview">✕</button></div>')+'<div class="'+(small?'':'dialog-body')+'">'+body+'</div><div class="dialog-footer">'+buttons+'</div></section></div>';document.body.style.overflow='hidden';decorate($('#modal-root'));$('#modal-root button')?.focus();revealPortfolio($('#modal-root'))}
function closeModal(immediate=false){const root=$('#modal-root'),back=root.firstElementChild;if(!back||back.classList.contains('closing')&&!immediate)return;const epoch=++modalEpoch;const finish=()=>{if(epoch!==modalEpoch)return;portfolioObserver?.disconnect();root.innerHTML='';document.body.style.overflow='';focusBefore?.focus({preventScroll:true})};if(immediate||reduceMotion()){finish();return}back.classList.remove('switching');back.classList.add('closing');setTimeout(finish,245)}
function demo(t){return {...t.sample}}function saveEditor(publish=false){const form=editor?.kind==='code'?$('#code-form'):$('#editor-form');if(!form?.reportValidity())return false;const p=editor;if(p.kind==='code'&&codeSize(p)>codeLimit){toast('Combined code exceeds 500 KB.');return false}if(data.creations.some(x=>x.id!==p.id&&(x.slug===p.slug||x.publishedSnapshot?.slug===p.slug))){toast('That address is already used by one of your creations.');return false}if(!p.id)p.id=crypto.randomUUID?.()||Date.now().toString();const next={...p,updated:new Date().toISOString()};if(publish){next.publishedSnapshot=publishSnapshot(next);next.published=true}const old=data.creations;data.creations=[next,...old.filter(x=>x.id!==p.id)];if(!storage()){data.creations=old;return false}toast(publish?'Portfolio published locally':'Portfolio saved');editor=null;location.hash='creations';return true}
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
function revealCards(root){registerReveals(root);fitCards(root)}
/* One motion system per template, observed only as content enters view. */

async function exportStyles(id){
 const read=async path=>{const res=await fetch(path);if(!res.ok)throw Error(path);return res};
 let css=await (await read('presets.css')).text();
 const pairs={phase:['form','mono'],margin:['memo','quiet'],sprint:['bold'],muse:['brush'],velvet:['signature'],studio:['brush','paper'],paper:['signature'],brief:['bold','signature'],memo:['brush'],tide:['signature'],groove:['brush'],vesper:['signature'],pop:['brush'],opal:['signature'],quiet:['signature'],plan:['bold']};
 const faces=new Set([id,...(pairs[id]||[])]);
 css=css.replace(/@font-face[^}]+}/g,x=>faces.has(x.match(/fonts\/(\w+)\.ttf/)?.[1])?x:'');
 for(const face of faces){
   if(!css.includes('fonts/'+face+'.ttf'))continue;
   const font=await (await read('fonts/'+face+'.ttf')).blob();
   const url=await new Promise((ok,bad)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=bad;f.readAsDataURL(font)});
   const license=await (await read('fonts/'+face+'.txt')).text();
   css='/* '+license+' */'+css.replace('fonts/'+face+'.ttf',url);
 }
 return css;
}
function activatePortfolioMotion(root){
 for(const btn of root.querySelectorAll('.reel-tools button')){
  btn.onclick=()=>{
   const rail=btn.parentElement.nextElementSibling;
   const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft, max=rail.scrollWidth-rail.clientWidth;
   const dir=Number(btn.dataset.step);
   const left=dir>0&&rail.scrollLeft>=max-2?0:dir<0&&rail.scrollLeft<2?max:rail.scrollLeft+dir*step;
   rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
 }
 // Measure actual advances, including custom cover text, once the typefaces settle.
 const lines=[...root.querySelectorAll('.line>span')];
 const fit=()=>{
   const ratios=lines.map(el=>el.isConnected&&el.offsetWidth?el.parentElement.clientWidth/el.offsetWidth:1);
   lines.forEach((el,i)=>{
    const ratio=ratios[i];
    el.style.setProperty('--fit',Math.min(1.23,ratio));
    el.style.setProperty('--height',Math.min(1,Math.max(.26,ratio*1.7)));
   });
 };
 fit();
 if(document.fonts)document.fonts.ready.then(fit);
 let resize;
 if('ResizeObserver'in window && lines.length){
  resize=new ResizeObserver(fit);
  for(const el of root.querySelectorAll('.headline'))resize.observe(el);
 }
 let watch;
 const cleanup={disconnect(){resize?.disconnect();watch?.disconnect()}};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!window.IntersectionObserver||!Element.prototype.animate||root.id==='live-preview'||root.closest?.('.mini'))return cleanup;
 const seen=new WeakSet();
 const effects={
   cloister:{clipPath:'inset(49.9% 0 49.9% 0)',opacity:.3},
   phase:{textShadow:'-.15em 0 #ff2a97,.15em 0 #00ffe4',transform:'skewX(14deg)'},
   margin:{transform:'perspective(1000px) rotateX(-47deg)',opacity:0},
   sprint:{transform:'translateX(-16%) skewX(-17deg)',opacity:0},
   muse:{transform:'rotate(4deg) translateY(12%)',opacity:0},
   syntax:{clipPath:'inset(0 100% 0 0)'},
   edition:{clipPath:'inset(0 0 100% 0)'},
   split:{transform:'translateY(-18%)',opacity:0},
   velvet:{filter:'blur(7px)',opacity:0},
   echo:{transform:'scale(.86)',opacity:0},
   studio:{clipPath:'inset(0 0 100% 0)',transform:'translateY(1.3em)'},
   paper:{transform:'scaleX(1.08)',opacity:0},
   brief:{clipPath:'inset(0 0 0 100%)'},
   frame:{filter:'blur(9px)',opacity:.12},
   mono:{clipPath:'inset(0 100% 0 0)'},
   bold:{transform:'scaleY(.14)',transformOrigin:'bottom'},
   quiet:{transform:'translateY(.7em)',opacity:0},
   signal:{transform:'translateX(17%) skewX(-11deg)',opacity:0},
   vesper:{clipPath:'inset(0 50% 0 50%)'},
   flux:{textShadow:'-.22em 0 #fb248e,.22em 0 #5beffa',opacity:.2},
   tide:{transform:'translateY(30px) rotate(-2.5deg)',opacity:.15},
   opal:{transform:'perspective(700px) rotateX(72deg)',opacity:0},
   memo:{transform:'rotate(-5deg) translateY(-14px)',opacity:0},
   form:{clipPath:'inset(100% 0 0 0)'},
   groove:{transform:'translateX(-5%) rotate(-4deg)',opacity:0},
   plan:{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'},
   pop:{transform:'scale(.78)',opacity:0},
   bare:{opacity:0}
 };
 function animate(el,i=0){
   if(!el||seen.has(el)||reduced.matches)return;
   seen.add(el);
   const k=el.closest('.nf').dataset.edition;
   const signed=el.matches('.note')&&['muse','velvet','brief','studio','paper','memo','pop','quiet','groove','tide','opal','vesper','frame'].includes(k);
   const from=signed?{clipPath:'inset(-60% 110% -60% -60%)'}:{...effects[k]};
   if(k==='signal'&&el.matches('.piece:nth-child(even),.note'))from.transform='translateX(-18%) skewX(12deg)';
   if(k==='split'&&el.matches('.note,.matter'))from.transform='translateY(18%)';
   const end={};
   for(const prop of Object.keys(from))end[prop]=({transform:'none',filter:'none',opacity:1,clipPath:k==='plan'?'polygon(0 0,100% 0,100% 100%,0 100%)':'inset(-60%)',transformOrigin:'bottom',letterSpacing:getComputedStyle(el).letterSpacing,textShadow:getComputedStyle(el).textShadow})[prop];
   const ease=k==='phase'?'steps(6,end)':['mono','syntax'].includes(k)?'steps(16,end)':k==='pop'?'cubic-bezier(.24,1.5,.42,1)':'cubic-bezier(.2,.72,.21,1)';
   el.animate([from,end],{duration:signed?1050:k==='quiet'?900:k==='flux'?430:670,delay:i*(signed?205:65),easing:ease,fill:'backwards'});
 }
 watch=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    const el=entry.target;watch.unobserve(el);
    if(el.matches('.s')){
     animate(el.querySelector('.chapter'));
     if(!el.querySelector('.piece'))animate(el.querySelector('.matter'),1);
    }else animate(el);
   }
 },{rootMargin:'0px 0px -3% 0px'});
 for(const pf of root.querySelectorAll('.nf')){
   if(pf.closest('.mini'))continue;
   pf.querySelectorAll('.s,.piece').forEach(el=>watch.observe(el));
   const start=()=>{if(pf.isConnected)pf.querySelectorAll('.line').forEach(animate)};
   start();
 }
 return cleanup;
}
function fitCards(root){
 if(!root)return;
 const els=[...root.querySelectorAll('.mini .line>span')];
 const fit=()=>{
  const scales=els.map(el=>el.isConnected&&el.offsetWidth?el.parentNode.clientWidth/el.offsetWidth:1);
  els.forEach((el,i)=>{el.style.setProperty('--fit',Math.min(1.23,scales[i]));el.style.setProperty('--height',Math.min(1,Math.max(.26,scales[i]*1.7)))});
 };
 requestAnimationFrame(()=>{fit();document.fonts?.ready.then(fit)});
}
function revealPortfolio(root){portfolioObserver?.disconnect();portfolioObserver=activatePortfolioMotion(root)}
async function route(){const epoch=++routeEpoch;closeModal(true);if(!firstRoute&&!reduceMotion()&&app.firstElementChild){app.classList.add('route-out');await new Promise(r=>setTimeout(r,140));if(epoch!==routeEpoch)return}app.classList.remove('route-out');let path=location.hash.slice(1)||'home';const publishedSlug=path.startsWith('portfolio/')?path.slice(10):'';if(publishedSlug)path='published';if(!['home','templates','creations','settings','editor','code','published'].includes(path))path='home';if(['editor','code'].includes(path)&&!editor){location.hash='creations';return}document.querySelectorAll('[data-nav]').forEach(a=>{let active=a.dataset.nav===(['editor','code','published'].includes(path)?'creations':path==='templates'?'home':path);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(path==='home'||path==='templates')renderHome();if(path==='creations')renderCreations();if(path==='settings')renderSettings();if(path==='editor')renderEditor();if(path==='code')renderCodeEditor();if(path==='published')showPublished(publishedSlug);decorate();revealCards(app);app.firstElementChild?.classList.add('route-in');firstRoute=false;if(path==='templates')requestAnimationFrame(()=>$('.sectionhead')?.scrollIntoView({block:'start',behavior:reduceMotion()?'instant':'smooth'}));else window.scrollTo(0,0)}

document.addEventListener('click',e=>{const anchor=e.target.closest('[data-port-anchor]');if(anchor){e.preventDefault();const target=[...anchor.closest('.nf').querySelectorAll('[id]')].find(el=>el.id===anchor.getAttribute('href').slice(1));target?.scrollIntoView({behavior:reduceMotion()?'instant':'smooth',block:'start'});return}const el=e.target.closest('[data-action]');if(!el)return;let a=el.dataset.action,id=el.dataset.id,p=data.creations.find(x=>x.id===id);if(a==='close-backdrop'){if(e.target===el)closeModal();return}if(a==='new'||a==='return-creations'){closeModal();if(location.hash==='#creations')window.scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'});else location.hash='creations';return}if(a==='choose-template'){location.hash='templates';return}if(a==='new-code'){startCode();return}if(a==='refresh-code'&&editor){if(codeSize(editor)>codeLimit){toast('Combined code exceeds 500 KB.');return}$('#live-preview').innerHTML=codeFrame(editor);return}if(a==='publish-editor'){saveEditor(true);return}if(a==='publish-draft'&&p){updatePublication(p);return}if(a==='unpublish'&&p){updatePublication(p,true);return}if(a==='open-published'&&p?.publishedSnapshot){location.hash='portfolio/'+p.publishedSnapshot.slug;return}if(a==='settings'){location.hash='settings';return}if(a==='theme'){data.settings.theme=id==='light'?'light':'dark';applyTheme();document.querySelectorAll('[data-action=theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===data.settings.theme)));if(storage())toast('Appearance saved');return}if(a==='filter'){filter=id;document.querySelectorAll('.pill').forEach(b=>{b.classList.toggle('active',b.dataset.id===id);b.setAttribute('aria-pressed',b.dataset.id===id)});renderGrid()}if(a==='reset-filter'){filter='All';query='';renderHome();decorate(app);revealCards(app)}if(a==='preview'){focusBefore=el;openPreset(getT(id))}if(a==='use'){closeModal();start(id)}if(a==='close')closeModal();if(a==='edit'&&p){editor={...p};location.hash=p.kind==='code'?'code':'editor'}if(a==='view'&&p)openModal(p.name||'Portfolio',p.kind==='code'?codeFrame(p):portfolio({...p,isDemo:false},true),'<button class="btn" data-action="export" data-id="'+esc(id)+'">Export HTML</button><button class="btn black" data-action="close">Done</button>');if(a==='delete'&&p)openModal('Delete portfolio?','<p>“'+esc(p.name)+'” will be removed from your local creations. Export a backup first if you want to keep it.</p>','<button class="btn" data-action="close">Cancel</button><button class="btn danger" data-action="confirm-delete" data-id="'+esc(id)+'">Delete</button>',true);if(a==='confirm-delete'&&p){let old=data.creations;data.creations=old.filter(x=>x.id!==id);if(storage()){closeModal();renderCreations();decorate(app);revealCards(app);toast('Portfolio deleted')}else data.creations=old}if(a==='cancel-edit'){editor=null;location.hash='creations'}if(a==='mobile'||a==='desktop'){$('#live-preview').classList.toggle('mobile',a==='mobile');document.querySelectorAll('[data-action=mobile],[data-action=desktop]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===a)))}if(a==='export')exportHTML(p);if(a==='export-editor')exportHTML(editor);if(a==='backup'){download('foliohome-backup.json',JSON.stringify(data,null,2),'application/json');toast('Backup ready')}if(a==='import')$('#import-file').click()});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;renderGrid()}if(e.target.closest('#code-form')&&e.target.name&&editor){const k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#code-slug').value=editor.slug}editor[k]=e.target.value;return}if(e.target.closest('#editor-form')&&e.target.name&&editor){if(e.target.name==='template')return;let k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#slug').value=editor.slug}editor[k]=e.target.value;refreshPreview()}});
document.addEventListener('change',async e=>{if(e.target.id==='sort'){sort=e.target.value;renderGrid()}if(e.target.id==='template'&&editor){editor.template=e.target.value;refreshPreview()}if(e.target.id==='code-files'&&editor?.kind==='code'){const files=[...e.target.files];try{if(files.reduce((n,f)=>n+f.size,0)>codeLimit)throw Error();const seen=new Set();const next={...editor};for(const f of files){const ext=f.name.split('.').pop().toLowerCase(),k=['html','htm'].includes(ext)?'html':ext;if(!['html','css','js'].includes(k)||seen.has(k))throw Error();seen.add(k);next[k]=await f.text()}if(codeSize(next)>codeLimit)throw Error();Object.assign(editor,next);for(const k of seen)$('#code-'+k).value=editor[k];if(editor.html)$('#live-preview').innerHTML=codeFrame(editor);toast('Code imported')}catch{toast('Choose one HTML, one CSS and one JS file, up to 500 KB total.')}e.target.value='';return}if(e.target.id==='import-file'){let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());if(!Array.isArray(imported.creations)||imported.creations.some(p=>!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.slug!=='string'||!(p.kind==='code'?typeof p.html==='string'&&codeSize(p)<=codeLimit:[...templates,...retired].some(t=>t.id===p.template))))throw Error();let map=new Map(data.creations.map(p=>[p.id,p]));for(let p of imported.creations)if(!map.has(p.id))map.set(p.id,p);let old=data.creations;data.creations=[...map.values()];if(storage())toast('Backup imported');else data.creations=old}catch{toast('Invalid backup file')}e.target.value=''}});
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
