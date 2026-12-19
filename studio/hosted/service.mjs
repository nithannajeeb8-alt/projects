const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
const reply=(value,status=200)=>Response.json(value,{headers,status});
const checkURL=v=>typeof v==='string'&&/^https:\/\/ik\.imagekit\.io\/asperanza\/[^?#]+\.(png|jpe?g|webp)$/i.test(v)&&!v.includes('..');
const permits=(list,email)=>String(list||'').split(',').map(v=>v.trim().toLowerCase()).includes(email.toLowerCase());
export async function serve(request,env,email){
 const url=new URL(request.url),path=url.pathname;
 const method=request.method;
 if(path==='/'&&method==='GET'){
  const asset=await env.ASSETS.fetch(request);
  const h=new Headers(asset.headers);for(const [k,v] of Object.entries(headers))h.set(k,v);
  h.set('Content-Security-Policy',"frame-ancestors 'none'; object-src 'none'; base-uri 'none'");
  return new Response(asset.body,{headers:h,status:asset.status})
 }
 if(request.headers.get('X-Asperanza')!=='studio'||request.headers.get('Sec-Fetch-Site')!=='same-origin'||(method==='POST'&&request.headers.get('Origin')!==url.origin))return reply({},403);
 if(path==='/studio-api/live'&&method==='GET'){
  const live=await fetch('https://asperanza.in/studio-content.json',{redirect:'error',cache:'no-store'});
  if(!live.ok||Number(live.headers.get('content-length'))>1500000)return reply({sha:null});
  const content=await live.arrayBuffer();if(content.byteLength>1500000)return reply({sha:null});
  const bytes=await new Blob(['blob '+content.byteLength+'\0',content]).arrayBuffer();
  const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
  return reply({sha})
 }
 if(!env.IMAGEKIT_PRIVATE_KEY||!permits(env.MEDIA_USERS,email))return reply({},403);
 const auth={Authorization:'Basic '+btoa(env.IMAGEKIT_PRIVATE_KEY+':')};
 if(path==='/studio-api/images'&&method==='GET'){
  let skip=url.searchParams.get('skip')||'0';if(!/^\d{1,6}$/.test(skip))return reply({},400);
  const res=await fetch('https://api.imagekit.io/v1/files?type=file&fileType=image&limit=50&skip='+skip,{headers:auth,redirect:'error'});
  if(!res.ok)return reply({},502);
  const list=await res.json();
  return reply({scanned:list.length,items:list.filter(x=>x.isPrivateFile===false&&checkURL(x.url)).map(x=>({url:x.url}))})
 }
 if(path==='/studio-api/upload'&&method==='POST'){
  if(!permits(env.UPLOAD_USERS,email))return reply({},403);
  const len=Number(request.headers.get('Content-Length'));if(!len||len>1900000)return reply({},413);
  const form=await request.formData(),f=form.get('file'),year=form.get('year');
  if(!/^20\d\d$/.test(year)||!(f instanceof File)||f.size>1800000||f.type!=='image/webp')return reply({},400);
  const buf=await f.arrayBuffer(),v=new DataView(buf),sig=new TextDecoder('latin1').decode(buf.slice(0,16));
  if(buf.byteLength<30||!/^RIFF[\s\S]{4}WEBPVP8[ LX]$/.test(sig)||v.getUint32(4,true)+8!==buf.byteLength)return reply({},400);
  const clean=new FormData();clean.set('folder','/'+year+'/studio/');clean.set('file',new Blob([buf],{type:'image/webp'}),'photo.webp');clean.set('fileName',crypto.randomUUID()+'.webp');clean.set('useUniqueFileName','true');clean.set('overwriteFile','false');clean.set('checks','"file.mime" IN ["image/webp"]');
  const res=await fetch('https://upload.imagekit.io/api/v1/files/upload',{method:'POST',body:clean,headers:auth,redirect:'error'});
  if(!res.ok)return reply({},502);const img=await res.json();
  if(!checkURL(img.url))return reply({},502);return reply({url:img.url})
 }
 return reply({},404)
}
