'use strict';
const templates=[
  {
    "id": "signal",
    "name": "Signal",
    "style": "Kinetic red",
    "price": 100,
    "cat": "Designer",
    "desc": "Motion & visual designer",
    "sample": {
      "isDemo": true,
      "template": "signal",
      "tagline": "I sketch in frames.",
      "services": "Titles | Openers with rhythm\nIdentity | Logos designed to move\nSocial | Short loops for launches",
      "name": "Maya Chen",
      "role": "Motion & visual designer",
      "location": "Toronto, Canada",
      "bio": "A word can hesitate, stumble or sprint. I block out those movements with paper cutouts on my desk before I open After Effects. Most of my work ends up on a stage or in the first few seconds of a film.",
      "skills": "Motion graphics, Art direction, Storyboards, Brand identity",
      "projects": "Last train | Festival titles | I timed the line breaks to the clatter of a train changing tracks. | Each arriving artist gets a different platform sign.\nIn transit | Wayfinding | The arrows on a night bus map became the strokes of a moving alphabet. | The route number stays still so riders can read it from across the road.\nPulse Radio | Station identity | I drew a wordmark that stretches with a presenter’s voice. | A quieter version takes over between programmes.\nCity loop | Opening credits | Street names move past the window of a bus at dawn. | The last name stops just long enough to become the film title.",
      "experience": "Motion designer | Independent | 2024–present\nMotion intern | Frame House | 2023",
      "awards": "Student motion reel selection",
      "education": "Graphic design | Creative studies | 2023",
      "email": "maya@example.com"
    }
  },
  {
    "id": "paper",
    "name": "Paper",
    "style": "Ivory serif",
    "price": 50,
    "cat": "Professional",
    "desc": "Product researcher",
    "sample": {
      "isDemo": true,
      "template": "paper",
      "tagline": "What happens after someone taps “Save”?",
      "services": "Interviews | Planning, recruitment and a set of annotated transcripts.\nUsability studies | Moderated sessions with a prototype or a live product.\nResearch synthesis | A working session to compare evidence and choose the next question.",
      "name": "Noah Ellis",
      "role": "Product researcher",
      "location": "Rotterdam, Netherlands",
      "bio": "I watch people return to a task a few days after they first try it. The most useful part of the session is often the minute before they remember where they put something.",
      "skills": "Interviews, Usability testing, Research synthesis, Product thinking",
      "projects": "The reading pile | Diary study | I asked commuters to keep a log of articles they saved on the train. | Most went back through their messages to find a link, even when the app had a reading list.\nOne more form | Usability study | Eight people tried to register for a workshop. Several stopped at a field asking for an organisation. | We made the field optional and explained who needed to fill it in.\nLost in the menu | Card sorting | I asked new members of a housing co-op to group the tasks they handled each month. | Their labels became the headings on the repairs page.",
      "experience": "Product researcher | Independent studies | 2024–present\nResearch assistant, University lab, 2023–2024",
      "awards": "Research methods symposium | Poster session",
      "education": "Interaction design | Professional studies | 2023",
      "email": "noah@example.com"
    }
  },
  {
    "id": "brief",
    "name": "Brief",
    "style": "Blue signature",
    "price": 50,
    "cat": "Student",
    "desc": "Commerce & finance student",
    "sample": {
      "isDemo": true,
      "template": "brief",
      "tagline": "What does a week on campus cost?",
      "services": "Analysis | Clean spreadsheets and clear charts\nResearch | Surveys, interviews and source checks\nPresenting | Short decks that lead to a decision",
      "name": "Avery James",
      "role": "Commerce & finance student",
      "location": "Kochi, India",
      "bio": "I started with a notebook of bus fares, lunch bills and photocopy receipts. Now I study the expenses students tend to leave out of a monthly budget. I also help run the college finance club.",
      "skills": "Excel, Financial analysis, Research, Presentation, Teamwork",
      "projects": "Campus spending | Survey design | When we asked for monthly totals, students often forgot small cash purchases. | We switched to a seven-day diary and grouped the entries by expense.\nBorrowing basics | Workshop | I built two sample card statements for our first-year workshop. | Students compared the cost of paying in full with paying the minimum.\nA café ledger | Cash flow | I modelled a campus café’s rent, stock orders and day-to-day receipts. | The spreadsheet shows how a term break affects the next rent payment.\nMarket entry | Team report | We compared rent and foot traffic at three possible stall locations. | Our report recommends a weekend trial near the bus stand.",
      "experience": "Student volunteer | Campus commerce initiative | 2026 | Research and event coordination\nFinance club member, Campus society, 2025–present",
      "awards": "Department seminar | Student presentation",
      "education": "Bachelor of Commerce | Undergraduate studies | 2024–2027",
      "email": "avery@example.com"
    }
  },
  {
    "id": "bold",
    "name": "Impact",
    "style": "Acid poster",
    "price": 100,
    "cat": "Designer",
    "desc": "Art director & type enthusiast",
    "sample": {
      "isDemo": true,
      "template": "bold",
      "tagline": "Read it from a moving tram.",
      "services": "Event posters | A street poster and smaller formats for the venue.\nLettering | Hand-drawn marks for shops, stages and record sleeves.\nTitle sequences | Short loops and opening credits.",
      "name": "Sam Carter",
      "role": "Art director & type enthusiast",
      "location": "Melbourne, Australia",
      "bio": "I print the first proof at full size and tape it to the studio window. If I have to cross the street to read the date, I go back and set the type again.",
      "skills": "Typography, Campaign concepts, Motion direction, Visual identity",
      "projects": "MAKE NOISE | Gig posters | Five bands shared the same bill. I gave each one a different weight of the same typeface. | The running order doubles as the poster.\nGOOD FORM | Sign painting | I traced the curves of a local gym’s old enamel sign. | Those curves now run through every letter on the front windows.\nLOUD LIBRARY | Reading week | I printed the first line of a novel across twelve tram stops. | The last poster sends readers to the library.\nOFFBEAT | Radio identity | The uneven spacing of the station call sign comes from a drummer counting in. | Hosts can set their own show titles in the alphabet.",
      "experience": "Art director | Independent | 2024–present\nDesigner | Print Collective | 2021–2024",
      "awards": "Local type showcase",
      "education": "Visual design | Creative studies | 2023",
      "email": "sam@example.com"
    }
  },
  {
    "id": "plan",
    "name": "Plan",
    "style": "Blueprint lettering",
    "price": 50,
    "cat": "Student",
    "desc": "Architecture student",
    "sample": {
      "name": "Dev Shah",
      "role": "Architecture student",
      "bio": "I walk the same block at breakfast, noon and closing time. I bring tracing paper to mark where people pause, then test the shape of a roof or courtyard against those drawings.",
      "skills": "CAD, Model making, Site surveys",
      "services": "Measured surveys|Plans drawn from direct observation and field notes.\nStudy models|Card models for comparing light, scale and circulation.",
      "experience": "Intern | Civic Workshop",
      "education": "Bachelor of Architecture | Year four",
      "awards": "Student model exhibition",
      "template": "plan",
      "isDemo": true,
      "tagline": "Where does the street find shade?",
      "location": "Mumbai",
      "projects": "Courtyard 06|Housing|A shared shaded court connects six homes.|I tested three courtyard widths using a morning shadow study.\nRain room|Pavilion|A roof that turns monsoon runoff into a public fountain.|A channel around the perimeter keeps the central path dry.",
      "email": "dev@example.com"
    }
  }
];
// Only an existing draft or backup can load a retired design.
const retired=[
 {"id":"studio","name":"Studio","retired":true},
 {"id":"mono","name":"Terminal","retired":true},
 {"id":"frame","name":"Frame","retired":true},
 {"id":"quiet","name":"Quiet","retired":true},
 {"id":"vesper","name":"Vesper","retired":true},
 {"id":"flux","name":"Flux","retired":true},
 {"id":"tide","name":"Tide","retired":true},
 {"id":"opal","name":"Opal","retired":true},
 {"id":"memo","name":"Memo","retired":true},
 {"id":"form","name":"Form","retired":true},
 {"id":"groove","name":"Groove","retired":true},
 {"id":"pop","name":"Bubble","retired":true},
 {"id":"bare","name":"Bare","retired":true},
 {"id":"sprint","name":"Sprint","retired":true,"originalNumbering":false},
 {"id":"muse","name":"Muse","retired":true,"originalNumbering":false},
 {"id":"syntax","name":"Syntax","retired":true,"originalNumbering":false},
 {"id":"edition","name":"Edition","retired":true,"originalNumbering":false},
 {"id":"split","name":"Split","retired":true,"originalNumbering":false},
 {"id":"velvet","name":"Velvet","retired":true,"originalNumbering":false},
 {"id":"echo","name":"Echo","retired":true,"originalNumbering":false},
 {"id":"cloister","name":"Cloister","retired":true,"originalNumbering":false},
 {"id":"phase","name":"Phase","retired":true,"originalNumbering":false},
 {"id":"margin","name":"Margin","retired":true,"originalNumbering":false}
];
const key='foliohome.v1';const $=s=>document.querySelector(s);const app=$('#app');const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const slugify=v=>String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50);
let data;try{data=JSON.parse(localStorage.getItem(key))||{}}catch{data={}}if(!Array.isArray(data.creations))data.creations=[];if(!data.settings)data.settings={name:'',email:'',domain:'foliohome.in',renewal:true};let filter='All',query='',sort='recommended',editor=null,toastTimer,focusBefore;
function applyTheme(){document.documentElement.dataset.theme=data.settings.theme==='light'?'light':'dark'}applyTheme();
const getT=id=>templates.find(t=>t.id===id)||retired.find(t=>t.id===id)||templates[0];const storage=()=>{try{localStorage.setItem(key,JSON.stringify(data));return true}catch{toast('Storage is full or unavailable. Export a backup before continuing.');return false}};function toast(txt){$('#toast').textContent=txt;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
const searchIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>';
const icons={grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',list:'M3 5h18M3 12h18M3 19h18',home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',creations:'M4 4h16v16H4z M4 9h16 M9 9v11',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',new:'M12 5v14M5 12h14',preview:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',edit:'M4 20l4-1 12-12-4-4L4 15z M14 5l4 4',delete:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7',export:'M12 3v12m-4-4 4 4 4-4 M4 16v5h16v-5',desktop:'M3 4h18v12H3z M8 21h8m-4-5v5',mobile:'M7 2h10v20H7z M11 18h2',close:'M6 6l12 12M18 6 6 18',view:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'};
const icon=k=>icons[k]?'<svg class="ui-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>':'';
function decorate(root=document){root.querySelectorAll('button[data-action]').forEach(el=>{if(el.querySelector('.ui-icon')||el.classList.contains('choose')||el.classList.contains('thumb')||el.classList.contains('avatar'))return;const k=el.dataset.nav||({use:'new', 'cancel-edit':'close','export-editor':'export','confirm-delete':'delete'}[el.dataset.action]||el.dataset.action);if(!icons[k])return;el.innerHTML=icon(k)+el.innerHTML.replace(/^\s*[＋✕]\s*/,'');if(el.dataset.action==='close'&&el.classList.contains('icon-btn'))el.innerHTML=icon('close')})}
// Each edition has its own cover, chapter order and project format.
const editions={
 sprint:["FULL","Speed","Racing poster","wsvrac","Pit notes|Campaigns|Toolkit|Ways to work|Team sheet|Start here"],
 muse:["Portraits","by @first","Cherry & rose","awrvsc","My approach|Sittings|Formats|Sessions|Studio notes|Book a sitting"],
 syntax:["<build>","@name","Code brackets","wsarvc","Readme|Releases|Stack|Collaborate|Change log|Get in touch"],
 edition:["The Edit","Written by @name","Newspaper serif","wavs rc","Byline|Features|Beats|Assignments|Masthead|Letters"],
 split:["Design","Systems","Two-tone modernist","swavrc","Principles|Case studies|Practice|Partnerships|Background|Let’s talk"],
 velvet:["COLLECTION","@name","Midnight metallic","avwsrc","Atelier|Collections|Materials|Commissions|Exhibitions|Enquiries"],
 echo:["ECHO","@name","Layered type","awsvrc","Introduction|Experiments|Skills|Open for|Education & roles|Say hello"],
 cloister:["Black Ink","@name","Gothic blackletter","arwsvc","Preface|Bindings|Tools|Commissions|Apprenticeship|Correspondence"],
 phase:["SHIFT","@name","Cyberpunk display","swarvc","Operator|Simulations|Loadout|Open channels|Logbook|Connect"],
 margin:["Field notes","@name","Handwritten notebook","awsrvc","On foot|Observations|Methods|Next steps|Studies|Write to me"],
 studio:['Creative','Portfolio','Burgundy script','awsvrc','The studio|Selected work|Disciplines|Commissions|Credits|Let’s create'],
 paper:['PORTFOLIO','Creative','Ivory serif','aswrvc','Research note|Field studies|Methods|How I work|Experience|Write to me'],
 brief:['PORTFOLIO','@name','Blue signature','arwsvc','Profile|Project files|Skills|Areas of focus|Academic record|Get in touch'],
 frame:['Still','Moments','Silver gelatin','wasvrc','Behind the lens|The series|Subjects|Commissions|Exhibitions & study|Enquiries'],
 mono:['@name','_dev','Terminal type','awsrvc','README.md|projects/|package.json|commands|git log|connect.sh'],
 bold:['@first','@last','Acid poster','wsarvc','In the studio|Selected work|Skills|Commissions|Background|Contact'],
 quiet:['@name','In practice','Forest letterpress','avwsrc','A short letter|Case notes|Expertise|How I can help|The path so far|Begin a conversation'],
 signal:['Moving','type.','Kinetic red','wvasrc','About me|Motion reel|In the studio|Commissions|Credits|Get in touch'],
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
const typeOrder=templates.map(t=>t.id);
function choices(p){
 const t=getT(p.template);
 return t.retired?[{...t,name:t.name+' (existing draft)'},...templates]:templates;
}
function coverWords(p){
 const [first,second]=editions[getT(p.template).id];
 const name=(p.name||'Your Name').trim()||'Your Name',words=name.split(/\s+/);
 const defaults=s=>s.replace(/@(name|role|first|last)/g,(_,key)=>({name,role:p.role||'Portfolio',first:words[0],last:words.slice(1).join(' ')||'Portfolio'})[key]);
 return [String(p.coverTitle||'').trim()||defaults(first),String(p.coverNote||'').trim()||defaults(second)];
}
function mini(t,p){return '<div class="mini shot"><div inert aria-hidden="true">'+portfolio(p||demo(t),false,true).replace(/ id="[^"]*"/g,'')+'</div></div>'}
function portfolio(p,full=false,miniature=false){
 const k=getT(p.template).id,uid='pf-'+slugify(p.slug||'sample')+'-';
 const name=esc(p.name||'Your Name'),role=esc(p.role||(p.isEditor?'Your professional title':'')),place=esc(p.location),bio=esc(p.bio),tag=esc(p.tagline);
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
 const legacyNumbering=getT(k).retired && getT(k).originalNumbering!==false;
 const indexed=['plan','paper','sprint','phase'].includes(k)||legacyNumbering;
 const smallIndex=i=>indexed?'<small>'+num(i)+'</small>':'';
 const craft=join(skills,(skill,i)=>'<li>'+smallIndex(i)+'<span>'+skill+'</span></li>');
 const offer=join(services,(row,i)=>{
  const [label,...detail]=split(row),d=esc(detail.join(' · '));
  if(['studio','quiet','flux','muse','split'].includes(k)&&d)return '<details class="offer"'+(i?'':' open')+'><summary>'+esc(label)+'</summary>'+paragraph(d)+'</details>';
  return '<div class="offer">'+smallIndex(i)+'<h3>'+esc(label)+'</h3>'+paragraph(d)+'</div>';
 });
 let record=join(cv,([type,head,...rest])=>'<div class="entry"><small>'+type+'</small><strong>'+head+'</strong>'+paragraph(rest.join(' · '))+'</div>');
 // Printed credits and academic records group the entries under their own headings.
 if(['brief','edition','velvet','paper','muse','cloister'].includes(k)){
  const kinds=[...new Set(cv.map(row=>row[0]))];
  record=join(kinds,kind=>div('archive-group','<h3>'+kind+'</h3>'+div('archive-items',join(cv.filter(row=>row[0]===kind),([,head,...rest])=>div('credit','<strong>'+head+'</strong>'+paragraph(rest.join(' · ')))))));
 }
 const tools=k==='signal'&&projects.length>1?'<div class="reel-tools"><button type="button" data-step="-1" aria-label="Previous project"><span class="prev-glyph" aria-hidden="true"></span></button><button type="button" data-step="1" aria-label="Next project"><span class="next-glyph" aria-hidden="true"></span></button></div>':'';
 const content={a:lead+(bio?div('letter',about):''),w:tools+div('pieces',pieces),s:craft?'<ol>'+craft+'</ol>':'',v:div('offers',offer),r:div('record',record),c:div('links',links)};
 const ids={a:'about',w:'work',s:'skills',v:'services',r:'cv',c:'contact'};
 const sequence=[...order.replace(/\s/g,'')].filter(key=>content[key]);
 const body=join(sequence,(key,i)=>{
   const id=ids[key],heading=titles['awsvrc'.indexOf(key)];
   const mark={plan:'SHEET '+num(i),sprint:'LAP '+num(i),edition:'p. '+num(i),paper:['I','II','III','IV','V','VI'][i],phase:'// '+num(i),margin:'§ '+(i+1)}[k]||(legacyNumbering?num(i):'');
   const folio=mark?'<small>'+mark+'</small>':'';
   return `<section class="s s-${id}" id="${uid+id}"><div class="chapter">${folio}<h2>${heading}</h2></div><div class="matter">${content[key]}</div></section>`;
 });
 return wrap(body+'<footer><span>© '+new Date().getFullYear()+' '+name+(p.isDemo?' · Fictional portfolio':'')+'</span>'+go('top','Back to top ↑')+'</footer>');
}
const testLines={coverTitle:'',coverNote:''};
let layout='grid';
const picks=typeOrder;
function demo(t){
 const profile={...t.sample};
 for(const [key,value] of Object.entries(testLines))if(value.trim())profile[key]=value.trim();
 return profile;
}
function card(t){
 return `<article class="design">
   <button class="thumb" data-action="preview" data-id="${t.id}" aria-label="Preview ${t.name}">
     ${mini(t)}<span class="peek">${icon('preview')} Preview</span>
   </button>
   <div class="caption">
    <div><h2>${t.name}</h2><span class="descriptor">${esc(t.style)}</span></div>
    <div class="cost"><span>₹${t.price}<span>/yr</span></span>
     <button class="choose" data-action="use" data-id="${t.id}" aria-label="Use ${t.name} template">Use template</button>
    </div>
   </div>
 </article>`;
}
function openPreset(t,step=0){
 const previous=focusBefore||document.activeElement;
 const group=Array.from(document.querySelectorAll('#template-grid .thumb'),b=>b.dataset.id);
 const ids=!group.includes(t.id)?picks:group;
 const i=ids.indexOf(t.id);
 const pager=ids.length>1?`<div class="pager"><button class="round" data-action="cycle" data-step="-1" data-id="${ids[(i+ids.length-1)%ids.length]}" aria-label="Previous template"><span class="prev-glyph" aria-hidden="true"></span></button><span>${i+1} / ${ids.length}</span><button class="round" data-action="cycle" data-step="1" data-id="${ids[(i+1)%ids.length]}" aria-label="Next template"><span class="next-glyph" aria-hidden="true"></span></button></div>`:'';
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
 if(b.dataset.action==='cycle') openPreset(getT(b.dataset.id),Number(b.dataset.step));

});
document.addEventListener('keydown',ev=>{
 if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.target.closest('input,textarea,select,.nf summary,.reel-tools'))return;
 const d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;
 if(d&&$('.pager')){ev.preventDefault();$('.pager [data-step="'+d+'"]')?.click()}
});
function renderHome(){
 const filters=['All','Student','Designer','Professional'];
 const field=(key,title)=>`<input type="text" placeholder="${title}" aria-label="${title} on all covers" value="${esc(testLines[key])}" maxlength="64" autocomplete="off" data-specimen="${key}">`;
 app.innerHTML=`<div class="wrap catalogue">
  <div class="masthead">
   <h1>Portfolio <em>templates</em></h1>
   <div class="tester">
    <div>Try your text on all covers<button id="clear-type" type="button">Reset</button></div>
    <div>${field('coverTitle','Main title')}${field('coverNote','Second line')}</div>
   </div>
  </div>
  <div class="sectionhead library-tools">
   <div class="pills" role="group" aria-label="Filter templates">
   ${filters.map(c=>`<button class="pill ${filter===c?'active':''}" data-action="filter" data-id="${c}" aria-pressed="${filter===c}">${c}</button>`).join('')}
   </div>
   <div class="tools">
    <label class="sort compact-filter"><select id="category" aria-label="Filter templates by category">${filters.map(c=>`<option ${filter===c?'selected':''}>${c}</option>`).join('')}</select></label>
    <label class="searchbar">${searchIcon}<input id="search" type="search" aria-label="Search templates" placeholder="Search" value="${esc(query)}" autocomplete="off"></label>
    <label class="sort"><select id="sort" aria-label="Sort templates">
     <option value="recommended">Curated</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">Name A–Z</option>
    </select></label>
    <div class="modes" role="group" aria-label="Layout">
     <button data-view="grid" aria-label="Gallery view" aria-pressed="${layout==='grid'}">${icon('grid')}</button>
     <button data-view="list" aria-label="List view" aria-pressed="${layout==='list'}">${icon('list')}</button>
    </div>
   </div>
  </div>
  <div class="sr" id="result-count" role="status"></div>
  <div id="template-grid" data-layout="${layout}"></div>
  <p class="pricing">Prices are examples. You can edit and export any design for free in this preview.</p>
 </div>`;
 $('#sort').value=sort;
 $('#category').onchange=event=>{
  const selected=event.target.value;
  Array.from(app.querySelectorAll('.pill')).find(button=>button.dataset.id===selected)?.click();
 };
 renderGrid();
 const fields=[...app.querySelectorAll('[data-specimen]')];
 const reset=$('#clear-type');
 function sync(){
  reset.disabled=!Object.values(testLines).some(Boolean);
  for(const cover of app.querySelectorAll('.design .thumb')){
   const words=coverWords(demo(getT(cover.dataset.id)));
   cover.querySelectorAll('.line>span').forEach((span,i)=>span.textContent=words[i]);
  }
  fitCards($('#template-grid'));
 }
 fields.forEach(input=>input.oninput=()=>{testLines[input.dataset.specimen]=input.value;sync()});
 reset.disabled=!Object.values(testLines).some(Boolean);
 reset.onclick=()=>{
  for(const input of fields)testLines[input.dataset.specimen]=input.value='';
  sync();fields[0].focus({preventScroll:true});
 };
 app.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{
  layout=button.dataset.view;
  $('#template-grid').dataset.layout=layout;
  app.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(button===el)));
  fitCards($('#template-grid'));
 });
}
function renderGrid(){let arr=templates.filter(t=>(filter==='All'||t.cat===filter)&&[t.name,t.cat,t.style,t.desc,t.sample?.role].join(' ').toLowerCase().includes(query.toLowerCase().trim()));$('#result-count').textContent=arr.length+' of '+templates.length+' designs';
if(sort==='recommended')arr.sort((a,b)=>typeOrder.indexOf(a.id)-typeOrder.indexOf(b.id));
if(sort==='low')arr.sort((a,b)=>a.price-b.price);if(sort==='high')arr.sort((a,b)=>b.price-a.price);if(sort==='az')arr.sort((a,b)=>a.name.localeCompare(b.name));$('#template-grid').innerHTML=arr.length?arr.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No templates found</h3><p>Try a different search or filter.</p><button class="btn" data-action="reset-filter">Clear filters</button></div>';decorate($('#template-grid'));revealCards($('#template-grid'))}
function creationCard(p){const custom=p.kind==='code',name=esc(p.name||'Untitled portfolio'),id=esc(p.id),published=!!p.publishedSnapshot;return '<article class="template creation-card"><button class="thumb" data-action="view" data-id="'+id+'" aria-label="Preview '+name+'">'+(custom?'<div class="code-thumbnail"><span>&lt;/&gt;</span><strong>'+name+'</strong><small>Custom HTML portfolio</small></div>':mini(getT(p.template),p))+'</button><div class="meta"><div class="meta-line"><h3>'+name+'</h3><span class="creation-status '+(published?'published':'')+'">'+(published?'Published locally':'Draft')+'</span></div><p>'+esc(custom?'Custom code':getT(p.template).name+' template')+'</p><div class="creation-url">'+(published?'#portfolio/'+esc(p.publishedSnapshot.slug):'Address: '+esc(p.slug))+'</div><div class="actions"><button class="btn" data-action="edit" data-id="'+id+'">Edit</button><button class="btn" data-action="view" data-id="'+id+'">Preview</button><button class="icon-btn" data-action="delete" data-id="'+id+'" aria-label="Delete '+name+'">Delete</button><button class="btn" data-action="duplicate" data-id="'+id+'">Duplicate</button></div><div class="actions publish-actions"><button class="btn black" data-action="publish-draft" data-id="'+id+'">'+(published?'Republish locally':'Publish locally')+'</button>'+(published?'<button class="btn" data-action="open-published" data-id="'+id+'">Open</button><button class="btn" data-action="unpublish" data-id="'+id+'">Unpublish</button>':'')+'</div></div></article>'}
function renderCreations(){app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>My portfolios</h1><p>Saved in this browser. Export a backup in Settings to move your work.</p></div></div><div class="creation-options"><button class="creation-option" data-action="choose-template"><div class="option-mark option-templates"><i></i><i></i><i></i></div><h2>Start with a template</h2><p>Use the visual editor to change the lettering, projects and layout.</p><span class="btn black">Browse templates</span></button><button class="creation-option" data-action="new-code"><div class="option-mark option-code">&lt;/&gt;</div><h2>Upload code</h2><p>Open an HTML file or paste your HTML, CSS and JavaScript.</p><span class="btn black">Create from code</span></button></div><div class="sectionhead"><div><h2>Saved work</h2></div></div>'+(data.creations.length?'<div class="grid">'+data.creations.map(creationCard).join('')+'</div>':'<div class="empty"><p>Your first draft will appear here when you save it.</p></div>')+'</div>'}
function renderSettings(){const s=data.settings;app.innerHTML='<div class="wrap settings"><div class="page-title"><div><h1>Settings</h1><p>These settings apply to this browser.</p></div></div><section class="setting-card appearance-card"><h2>Appearance</h2><p>This changes the editor and gallery. Your portfolio keeps its colours.</p><div class="theme-options"><button class="theme-option" data-action="theme" data-id="dark" aria-pressed="'+(s.theme!=='light')+'"><span class="theme-swatch swatch-dark"><i></i><b></b></span><span>Dark</span></button><button class="theme-option" data-action="theme" data-id="light" aria-pressed="'+(s.theme==='light')+'"><span class="theme-swatch swatch-light"><i></i><b></b></span><span>Light</span></button></div></section><form id="settings-form"><section class="setting-card"><h2>Profile</h2><p>Personal details used when you create a portfolio.</p><div class="fields"><div class="field"><label for="setting-name">Full name</label><input id="setting-name" name="name" value="'+esc(s.name)+'" placeholder="Your name"></div><div class="field"><label for="setting-email">Email</label><input id="setting-email" name="email" type="email" value="'+esc(s.email)+'" placeholder="you@example.com"></div></div><button class="btn black" type="submit">Save preferences</button></section><section class="setting-card"><h2>Publishing preferences</h2><p>This domain appears in the editor for reference only.</p><div class="field"><label for="setting-domain">Portfolio domain</label><input id="setting-domain" name="domain" value="'+esc(s.domain)+'" placeholder="foliohome.in" pattern="[A-Za-z0-9.-]+"></div><button class="btn" type="submit">Save domain</button></section></form><section class="setting-card"><h2>Data & backup</h2><p>Export creations or import a previously exported studio backup.</p><div class="actions"><button class="btn" data-action="backup">Export backup</button><button class="btn" data-action="import">Import backup</button><input hidden type="file" id="import-file" accept="application/json,.json"></div></section></div>'}
const listLines=v=>String(v||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
function validLink(v){try{let u=new URL(String(v));return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(v,label){const url=validLink(v);return url?'<a class="port-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':''}
function optionalField(p,k,label,placeholder='',type='text',area=false){return '<div class="field"><label for="'+k+'">'+label+'</label>'+(area?'<textarea id="'+k+'" name="'+k+'" maxlength="3500" placeholder="'+esc(placeholder)+'">'+esc(p[k])+'</textarea>':'<input id="'+k+'" name="'+k+'" type="'+type+'" maxlength="500" placeholder="'+esc(placeholder)+'" value="'+esc(p[k])+'">')+'</div>'}
function extendedFields(p){return '<details class="form-group" open><summary>Professional background</summary>'+optionalField(p,'tagline','Tagline','A short statement')+optionalField(p,'services','Services or focus areas','Title | Description (one per line)','text',true)+optionalField(p,'location','Location','City, country')+optionalField(p,'skills','Skills','Communication, Excel, Python…','text',true)+optionalField(p,'experience','Experience','Role | Organization | Dates | Contribution','text',true)+optionalField(p,'education','Education','Degree | Institution | Year','text',true)+optionalField(p,'awards','Certifications & achievements','Certification | Issuer | Year','text',true)+'</details><details class="form-group"><summary>Links</summary>'+optionalField(p,'resume','Résumé / CV URL','https://…','url')+optionalField(p,'linkedin','LinkedIn URL','https://…','url')+optionalField(p,'website','Website URL','https://…','url')+'</details>'}
function renderEditor(){const p=editor;app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>'+esc(p.id?'Edit portfolio':'Create portfolio')+'</h1><p>Select a line on the cover to edit it.</p></div><button class="btn" data-action="cancel-edit">Back</button></div><div class="editor"><form id="editor-form" class="editor-panel"><h2>Portfolio details</h2><div class="field"><label for="template">Template</label><select name="template" id="template">'+choices(p).map(t=>'<option value="'+t.id+'" '+(t.id===p.template?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>'+coverFields(p)+'<div class="field"><label for="name">Full name</label><input required maxlength="70" id="name" name="name" placeholder="Your name" value="'+esc(p.name)+'"></div><div class="field"><label for="slug">Portfolio address</label><input required maxlength="50" pattern="[a-z0-9]+(-[a-z0-9]+)*" id="slug" name="slug" placeholder="your-name" value="'+esc(p.slug)+'"><span id="url-preview"></span></div><div class="field"><label for="role">Professional title</label><input id="role" name="role" maxlength="100" placeholder="Designer, student, developer…" value="'+esc(p.role)+'"></div><div class="field"><label for="bio">About you</label><textarea id="bio" name="bio" maxlength="2400" placeholder="Write a short introduction">'+esc(p.bio)+'</textarea></div><div class="field"><label for="projects">Projects & achievements</label><textarea id="projects" name="projects" maxlength="2000" placeholder="Title | Role | Process | Outcome | Project URL">'+esc(p.projects)+'</textarea><small>One project per line. Use | between optional details.</small></div>'+extendedFields(p)+'<div class="field"><label for="email">Public contact email (optional)</label><input id="email" type="email" name="email" value="'+esc(p.email)+'"></div><div class="editor-actions"><button type="submit" class="btn">Save portfolio</button><button type="button" class="btn black" data-action="publish-editor">Publish locally</button><button type="button" class="btn" data-action="export-editor">Export HTML</button></div><div class="notice">Local publishing saves a copy in this browser. Export HTML to host it elsewhere.</div></form><section class="editor-preview"><div class="preview-toolbar"><span>Live preview</span><div><button class="btn" data-action="desktop" aria-pressed="true">Desktop</button> <button class="btn" data-action="mobile" aria-pressed="false">Mobile</button></div></div><div id="live-preview" class="preview-shell"></div></section></div></div>';refreshPreview();decorate(app)}
const codeLimit=500000;
function codeDocument(p,preview=false){
 const html=String(p.html||''),css=String(p.css||''),js=String(p.js||'');
 const policy=preview?'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src \'none\'; frame-src \'none\'; object-src \'none\'; form-action \'none\'; base-uri \'none\'">':'';
 const escapeClose=(text,tag)=>text.replace(new RegExp('</'+tag,'gi'),'<\\/'+tag);
 const prefix='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+policy;
 return prefix+html+(css?'<style>'+escapeClose(css,'style')+'</style>':'')+(js?'<script>'+escapeClose(js,'script')+'</script>':'');
}
function codeFrame(p){return '<iframe class="custom-frame" sandbox="allow-scripts" referrerpolicy="no-referrer" title="'+esc(p.name||'Custom portfolio')+' — isolated preview" srcdoc="'+esc(codeDocument(p,true))+'"></iframe>'}
function renderCodeEditor(){const p=editor;app.innerHTML='<div class="wrap"><div class="page-title"><div><h1>'+esc(p.id?'Edit custom portfolio':'Create from code')+'</h1><p>Upload a self-contained HTML file or paste your own code.</p></div><button class="btn" data-action="cancel-edit">Back</button></div><div class="editor code-editor"><form id="code-form" class="editor-panel"><h2>Portfolio details</h2><div class="field"><label for="code-name">Portfolio name</label><input id="code-name" name="name" required maxlength="70" value="'+esc(p.name)+'" placeholder="Your portfolio"></div><div class="field"><label for="code-slug">Portfolio address</label><input required id="code-slug" name="slug" maxlength="50" pattern="[a-z0-9]+(-[a-z0-9]+)*" value="'+esc(p.slug)+'" placeholder="your-name"></div><div class="field"><label for="code-files">Upload HTML, CSS or JS files</label><input id="code-files" type="file" accept=".html,.htm,.css,.js" multiple><small>One file per type. Combined maximum 500 KB. Use data-embedded assets in preview.</small></div><div class="field"><label for="code-html">HTML</label><textarea required id="code-html" name="html" spellcheck="false" maxlength="500000" placeholder="&lt;h1&gt;My portfolio&lt;/h1&gt;">'+esc(p.html)+'</textarea></div><details class="form-group"><summary>Optional CSS and JavaScript</summary><div class="field"><label for="code-css">CSS</label><textarea id="code-css" name="css" spellcheck="false" maxlength="500000">'+esc(p.css)+'</textarea></div><div class="field"><label for="code-js">JavaScript</label><textarea id="code-js" name="js" spellcheck="false" maxlength="500000">'+esc(p.js)+'</textarea></div></details><div class="editor-actions"><button type="button" class="btn" data-action="refresh-code">Run preview</button><button type="submit" class="btn">Save draft</button><button type="button" class="btn black" data-action="publish-editor">Publish locally</button><button type="button" class="btn" data-action="export-editor">Export HTML</button></div><div class="notice">Only run code you trust. Preview scripts run in an isolated frame; external assets, network requests, forms and access to studio storage are restricted. Local publishing is visible only in this browser; export HTML to host it on your own domain.</div></form><section class="editor-preview"><div class="preview-toolbar"><span>Isolated preview</span><div><button class="btn" data-action="desktop" aria-pressed="true" aria-pressed="true">Desktop</button> <button class="btn" data-action="mobile" aria-pressed="false" aria-pressed="false">Mobile</button></div></div><div id="live-preview" class="preview-shell code-shell">'+(p.html?codeFrame(p):'<div class="code-empty">Upload or paste HTML, then run preview.</div>')+'</div></section></div></div>';decorate(app)}
function startCode(){editor={kind:'code',id:null,name:'',slug:'',html:'',css:'',js:''};location.hash='code'}
function codeSize(p){return new TextEncoder().encode(String(p.html||'')+String(p.css||'')+String(p.js||'')).length}
function publishSnapshot(p){const {publishedSnapshot,published,...draft}=p;return {...draft,publishedAt:new Date().toISOString()}}
function showPublished(slug){const p=data.creations.find(x=>x.publishedSnapshot?.slug===slug)?.publishedSnapshot;app.innerHTML='<div class="wrap published-wrap"><div class="page-title"><div><h1>'+esc(p?.name||'Portfolio unavailable')+'</h1><p>'+(p?'Published locally · only this browser':'This local snapshot does not exist in this browser.')+'</p></div><button class="btn" data-action="return-creations">Back to creations</button></div>'+(p?(p.kind==='code'?'<div class="published-code">'+codeFrame(p)+'</div>':portfolio({...p,isDemo:false},true)):'')+'</div>';revealPortfolio(app)}
function updatePublication(p,remove=false){const next={...p};if(remove){delete next.publishedSnapshot;delete next.published}else{if(data.creations.some(x=>x.id!==p.id&&x.publishedSnapshot?.slug===p.slug)){toast('This address is already published locally.');return}next.publishedSnapshot=publishSnapshot(p);next.published=true}const old=data.creations;data.creations=old.map(x=>x.id===p.id?next:x);if(!storage()){data.creations=old;return}renderCreations();decorate(app);revealCards(app);toast(remove?'Local portfolio unpublished':'Portfolio published locally')}
function coverFields(p){
 const fields=['coverTitle','coverNote'].map((field,i)=>`<div class="field">
  <div class="cover-row"><label for="${field}">${i?'Second line':'Main title'}</label>
  <button class="cover-reset" type="button" aria-label="Reset ${i?'second line':'main title'}" data-reset="${field}">Reset</button></div>
  <input type="text" name="${field}" id="${field}" maxlength="64" autocomplete="off" value="${esc(coverWords(p)[i])}">
 </div>`).join('');
 return '<section class="cover-controls"><h3>Cover title</h3><div id="cover-sample" aria-hidden="true"></div>'+fields+'<small>Reset restores the original line.</small></section>';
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
 const current={...editor,isDemo:false,isEditor:true};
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
matchMedia('(max-width:860px)').addEventListener('change',()=>fitCards($('#cover-sample')));
function start(t){editor={...Object.fromEntries(Object.entries(testLines).filter(([,v])=>v.trim())),id:null,template:t||templates[0].id,name:data.settings.name||'',slug:slugify(data.settings.name||''),role:'',bio:'',projects:'',email:data.settings.email||''};if(location.hash==='#editor')route();else location.hash='editor'}
let modalEpoch=0,portfolioObserver;
function openModal(t,body,buttons='',small=false){modalEpoch++;document.querySelectorAll('body>.top,body>main,body>footer').forEach(x=>x.inert=true);portfolioObserver?.disconnect();focusBefore=document.activeElement;$('#modal-root').innerHTML='<div class="dialog-backdrop" data-action="close-backdrop"><section class="dialog '+(small?'small-dialog':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(t)+'">'+(small?'<h2>'+esc(t)+'</h2>':'<div class="dialog-head"><h2>'+esc(t)+'</h2><button class="icon-btn" data-action="close" aria-label="Close preview">✕</button></div>')+'<div class="'+(small?'':'dialog-body')+'">'+body+'</div><div class="dialog-footer">'+buttons+'</div></section></div>';document.body.style.overflow='hidden';decorate($('#modal-root'));$('#modal-root button')?.focus();revealPortfolio($('#modal-root'))}
function closeModal(immediate=false){const root=$('#modal-root'),back=root.firstElementChild;if(!back||back.classList.contains('closing')&&!immediate)return;const epoch=++modalEpoch;const finish=()=>{if(epoch!==modalEpoch)return;portfolioObserver?.disconnect();root.innerHTML='';document.body.style.overflow='';document.querySelectorAll('body>.top,body>main,body>footer').forEach(x=>x.inert=false);focusBefore?.focus({preventScroll:true})};if(immediate||reduceMotion()){finish();return}back.classList.remove('switching');back.classList.add('closing');setTimeout(finish,245)}
function saveEditor(publish=false){const form=editor?.kind==='code'?$('#code-form'):$('#editor-form');if(!form?.reportValidity())return false;const p=editor;if(p.kind==='code'&&codeSize(p)>codeLimit){toast('Combined code exceeds 500 KB.');return false}if(data.creations.some(x=>x.id!==p.id&&(x.slug===p.slug||x.publishedSnapshot?.slug===p.slug))){toast('That address is already used by one of your creations.');return false}if(!p.id)p.id=crypto.randomUUID?.()||Date.now().toString();const next={...p,updated:new Date().toISOString()};if(publish){next.publishedSnapshot=publishSnapshot(next);next.published=true}const old=data.creations;data.creations=[next,...old.filter(x=>x.id!==p.id)];if(!storage()){data.creations=old;return false}toast(publish?'Portfolio published locally':'Portfolio saved');editor=null;location.hash='creations';return true}
function download(filename,content,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function exportHTML(p){if(!p)return;if(p.kind==='code'){if(codeSize(p)>codeLimit){toast('Combined code exceeds 500 KB.');return}download((p.slug||'portfolio')+'.html',codeDocument(p,false),'text/html');toast('HTML download ready — run trusted code only');return}try{const css=await exportStyles(getT(p.template).id);download((p.slug||'portfolio')+'.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(p.name||'Portfolio')+'</title><style>'+css+'body{margin:0}</style></head><body>'+portfolio({...p,isDemo:false},true)+'<script>(' + activatePortfolioMotion.toString() + ')(document);</script></body></html>','text/html');toast('HTML download ready')}catch{toast('Could not prepare HTML export. Try again.')}}
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let routeEpoch=0,firstRoute=true;
function revealCards(root){fitCards(root)}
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
   const signed=el.matches('.note')&&['brief','studio','paper','memo','pop','quiet','groove','tide','opal','vesper','frame'].includes(k);
   let from=signed?{clipPath:'inset(-60% 110% -60% -60%)'}:{...effects[k]};
   if(k==='signal'&&el.matches('.piece:nth-child(even),.note,li:nth-child(even)'))from.transform='translateX(-18%) skewX(12deg)';
   if(k==='split'&&el.matches('.note,.matter,li:nth-child(even),.offer:nth-child(even)'))from.transform='translateY(18%)';
   // Let individual pieces move like their printed counterparts.
   if(el.matches('.piece')){
    if(k==='edition')from={opacity:0,transform:'translateY(10px)'};
    if(k==='brief')from={transform:'translateY(24px) rotate(-1deg)',opacity:0};
    if(k==='muse')from={clipPath:'inset(0 0 0 100%)'};
    if(k==='split')from={clipPath:'inset(0 49.8% 0 49.8%)'};
    if(k==='echo')from={transform:'translateY(2.2em)',opacity:0};
    if(k==='paper')from={opacity:0,transform:'translateX(-1.5em)'};
    if(k==='bold')from={clipPath:'inset(0 0 100% 0)'};
   }
   if(el.matches('.matter')&&['phase','sprint','signal','bold','syntax','velvet'].includes(k)){
    from={opacity:0,transform:'translateY(14px)'};
   }
   if(k==='velvet'&&el.matches('.note'))from={opacity:0,transform:'translateX(-8%)'};
   if(k==='echo'&&el.matches('.main'))from={textShadow:'0 0 #7854d9,0 0 #f8e5fc,0 0 #fff',opacity:0};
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
     if(!el.querySelector('.piece')){
      const matter=el.querySelector('.matter');
      const rows=matter.querySelectorAll('li,.offer,.entry,.archive-group');
      if(rows.length && rows.length<=8)rows.forEach((row,index)=>animate(row,index+1));
      else animate(matter,1);
     }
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
async function route(){const epoch=++routeEpoch;closeModal(true);if(!firstRoute&&!reduceMotion()&&app.firstElementChild){app.classList.add('route-out');await new Promise(r=>setTimeout(r,140));if(epoch!==routeEpoch)return}app.classList.remove('route-out');let path=location.hash.slice(1)||'home';const publishedSlug=path.startsWith('portfolio/')?path.slice(10):'';if(publishedSlug)path='published';if(!['home','templates','creations','settings','editor','code','published'].includes(path))path='home';if(['editor','code'].includes(path)&&!editor){location.hash='creations';return}document.querySelectorAll('[data-nav]').forEach(a=>{let active=a.dataset.nav===(['editor','code','published'].includes(path)?'creations':path==='templates'?'home':path);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(path==='home'||path==='templates')renderHome();if(path==='creations')renderCreations();if(path==='settings')renderSettings();if(path==='editor')renderEditor();if(path==='code')renderCodeEditor();if(path==='published')showPublished(publishedSlug);decorate();revealCards(app);app.firstElementChild?.classList.add('route-in');firstRoute=false;window.scrollTo(0,0)}

document.addEventListener('click',e=>{const anchor=e.target.closest('[data-port-anchor]');if(anchor){e.preventDefault();const target=[...anchor.closest('.nf').querySelectorAll('[id]')].find(el=>el.id===anchor.getAttribute('href').slice(1));target?.scrollIntoView({behavior:reduceMotion()?'instant':'smooth',block:'start'});return}const el=e.target.closest('[data-action]');if(!el)return;let a=el.dataset.action,id=el.dataset.id,p=data.creations.find(x=>x.id===id);if(a==='close-backdrop'){if(e.target===el)closeModal();return}if(a==='new'||a==='return-creations'){closeModal();if(location.hash==='#creations')window.scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'});else location.hash='creations';return}if(a==='choose-template'){location.hash='templates';return}if(a==='new-code'){startCode();return}if(a==='refresh-code'&&editor){if(codeSize(editor)>codeLimit){toast('Combined code exceeds 500 KB.');return}$('#live-preview').innerHTML=codeFrame(editor);return}if(a==='publish-editor'){saveEditor(true);return}if(a==='publish-draft'&&p){updatePublication(p);return}if(a==='unpublish'&&p){updatePublication(p,true);return}if(a==='open-published'&&p?.publishedSnapshot){location.hash='portfolio/'+p.publishedSnapshot.slug;return}if(a==='settings'){location.hash='settings';return}if(a==='theme'){data.settings.theme=id==='light'?'light':'dark';applyTheme();document.querySelectorAll('[data-action=theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===data.settings.theme)));if(storage())toast('Appearance saved');return}if(a==='filter'){filter=id;$('#category').value=id;document.querySelectorAll('.pill').forEach(b=>{b.classList.toggle('active',b.dataset.id===id);b.setAttribute('aria-pressed',b.dataset.id===id)});renderGrid()}if(a==='reset-filter'){query='';$('#search').value='';$('.pill[data-id=All]').click();$('#search').focus()}if(a==='preview'){focusBefore=el;openPreset(getT(id))}if(a==='use'){closeModal();start(id)}if(a==='close')closeModal();if(a==='edit'&&p){editor={...p};location.hash=p.kind==='code'?'code':'editor'}if(a==='view'&&p)openModal(p.name||'Portfolio',p.kind==='code'?codeFrame(p):portfolio({...p,isDemo:false},true),'<button class="btn" data-action="export" data-id="'+esc(id)+'">Export HTML</button><button class="btn black" data-action="close">Done</button>');if(a==='delete'&&p)openModal('Delete portfolio?','<p>“'+esc(p.name)+'” will be removed from your local creations. Export a backup first if you want to keep it.</p>','<button class="btn" data-action="close">Cancel</button><button class="btn danger" data-action="confirm-delete" data-id="'+esc(id)+'">Delete</button>',true);if(a==='confirm-delete'&&p){let old=data.creations;data.creations=old.filter(x=>x.id!==id);if(storage()){closeModal();renderCreations();decorate(app);revealCards(app);toast('Portfolio deleted')}else data.creations=old}if(a==='cancel-edit'){editor=null;location.hash='creations'}if(a==='mobile'||a==='desktop'){$('#live-preview').classList.toggle('mobile',a==='mobile');document.querySelectorAll('[data-action=mobile],[data-action=desktop]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===a)))}if(a==='export')exportHTML(p);if(a==='export-editor')exportHTML(editor);if(a==='backup'){download('foliohome-backup.json',JSON.stringify(data,null,2),'application/json');toast('Backup ready')}if(a==='import')$('#import-file').click()});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;renderGrid()}if(e.target.closest('#code-form')&&e.target.name&&editor){const k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#code-slug').value=editor.slug}editor[k]=e.target.value;return}if(e.target.closest('#editor-form')&&e.target.name&&editor){if(e.target.name==='template')return;let k=e.target.name;if(k==='name'&&(!editor.slug||editor.slug===slugify(editor.name))){editor.slug=slugify(e.target.value);$('#slug').value=editor.slug}editor[k]=e.target.value;refreshPreview()}});
document.addEventListener('change',async e=>{if(e.target.id==='sort'){sort=e.target.value;renderGrid()}if(e.target.id==='template'&&editor){editor.template=e.target.value;refreshPreview()}if(e.target.id==='code-files'&&editor?.kind==='code'){const files=[...e.target.files];try{if(files.reduce((n,f)=>n+f.size,0)>codeLimit)throw Error();const seen=new Set();const next={...editor};for(const f of files){const ext=f.name.split('.').pop().toLowerCase(),k=['html','htm'].includes(ext)?'html':ext;if(!['html','css','js'].includes(k)||seen.has(k))throw Error();seen.add(k);next[k]=await f.text()}if(codeSize(next)>codeLimit)throw Error();Object.assign(editor,next);for(const k of seen)$('#code-'+k).value=editor[k];if(editor.html)$('#live-preview').innerHTML=codeFrame(editor);toast('Code imported')}catch{toast('Choose one HTML, one CSS and one JS file, up to 500 KB total.')}e.target.value='';return}if(e.target.id==='import-file'){let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());if(!Array.isArray(imported.creations)||imported.creations.some(p=>!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.slug!=='string'||!(p.kind==='code'?typeof p.html==='string'&&codeSize(p)<=codeLimit:[...templates,...retired].some(t=>t.id===p.template))))throw Error();let map=new Map(data.creations.map(p=>[p.id,p]));for(let p of imported.creations)if(!map.has(p.id))map.set(p.id,p);let old=data.creations;data.creations=[...map.values()];if(storage())toast('Backup imported');else data.creations=old}catch{toast('Invalid backup file')}e.target.value=''}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='editor-form'||e.target.id==='code-form')saveEditor();if(e.target.id==='settings-form'){const f=new FormData(e.target);data.settings={...data.settings,name:String(f.get('name')||''),email:String(f.get('email')||''),domain:String(f.get('domain')||'foliohome.in')};if(storage())toast('Settings saved')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal-root').children.length)closeModal();if(e.key==='Tab'&&$('#modal-root').children.length){let f=[...$('#modal-root').querySelectorAll('button,a,input,select,textarea,summary')].filter(x=>x.getClientRects().length);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});window.addEventListener('hashchange',route);route();
document.addEventListener('click',e=>{const b=e.target.closest('[data-action="duplicate"]');if(!b)return;const p=data.creations.find(x=>String(x.id)===b.dataset.id);if(!p)return;const {publishedSnapshot,published,...c}=p;const n=Date.now().toString(36);data.creations.unshift({...c,id:n,name:(p.name||'Untitled')+' copy',slug:(p.slug||'portfolio').slice(0,30)+'-'+n.slice(-4)});if(storage()){renderCreations();decorate(app)}else data.creations.shift()});
document.addEventListener('keydown',e=>{const s=$('#search');if(e.key==='/'&&s&&!$('.dialog')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();s.focus()}});

// Fit live lettering after column changes, without restarting any animations.
let nextFit;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(nextFit);
 nextFit=requestAnimationFrame(()=>fitCards(app));
});
let swipe;
document.addEventListener('touchstart',event=>{
 swipe=event.touches.length===1&&event.target.closest('.dialog .cover')?event.touches[0]:null;
},{passive:true});
document.addEventListener('touchend',event=>{
 if(!swipe)return;
 const dx=event.changedTouches[0].clientX-swipe.clientX,dy=event.changedTouches[0].clientY-swipe.clientY;
 swipe=null;
 if(Math.abs(dx)<60||Math.abs(dy)*1.7>Math.abs(dx)||!$('.pager'))return;
 if(event.cancelable)event.preventDefault();
 $('.pager [data-step="'+(dx<0?1:-1)+'"]')?.click();
},{passive:false});
document.addEventListener('touchcancel',()=>swipe=null,{passive:true});
