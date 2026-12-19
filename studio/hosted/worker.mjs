import {createRemoteJWKSet,jwtVerify} from 'jose';
import {serve} from './service.mjs';
let cachedIssuer,keys;
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  try {
   if(url.protocol!=='https:'||url.hostname!==env.STUDIO_HOST||!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_ISSUER)||!env.ACCESS_AUD)throw Error();
   const token=request.headers.get('cf-access-jwt-assertion');if(!token)throw Error();
   if(!keys||cachedIssuer!==env.ACCESS_ISSUER){
    cachedIssuer=env.ACCESS_ISSUER;
    keys=createRemoteJWKSet(new URL('/cdn-cgi/access/certs',cachedIssuer))
   }
   const {payload}=await jwtVerify(token,keys,{issuer:env.ACCESS_ISSUER,audience:env.ACCESS_AUD,algorithms:['RS256'],requiredClaims:['exp','sub','email']});
   if(typeof payload.email!=='string'||!payload.email)throw Error();
   return await serve(request,env,payload.email)
  }catch{return new Response('Access unavailable. Contact the Studio administrator.',{status:403,headers:{'cache-control':'no-store'}})}
 }
}
