interface Env { ASSETS: {fetch(request:Request):Promise<Response>}; RESEND_API_KEY?: string; CONTACT_TO_EMAIL?: string; CONTACT_FROM_EMAIL?: string; }
const attempts=new Map<string,{count:number;reset:number}>();
const recent=new Map<string,number>();
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','strict-transport-security':'max-age=31536000; includeSubDomains'}});
export default { async fetch(request:Request,env:Env):Promise<Response>{
 const url=new URL(request.url);
 if(url.pathname==='/api/contact'){
  const origin=request.headers.get('Origin');if(origin&&origin!==url.origin)return json({error:'Invalid request origin.'},403);
  if(request.method!=='POST')return json({error:'Method not allowed.'},405);
  if(!env.RESEND_API_KEY||!env.CONTACT_TO_EMAIL||!env.CONTACT_FROM_EMAIL)return json({error:'The enquiry service is not configured yet. Please try again later.'},503);
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';const now=Date.now();const bucket=attempts.get(ip);
  if(bucket&&bucket.reset>now&&bucket.count>=5)return json({error:'Too many enquiries. Please wait before trying again.'},429);
  if(!bucket||bucket.reset<=now)attempts.set(ip,{count:1,reset:now+600000});else bucket.count++;
  let raw='';try{raw=await request.text();}catch{return json({error:'Invalid request.'},400);}
  if(new TextEncoder().encode(raw).length>16000)return json({error:'Request is too large.'},413);
  let body:any;try{if((request.headers.get('content-type')||'').includes('application/json'))body=JSON.parse(raw);else{const params=new URLSearchParams(raw);body=Object.fromEntries(params.entries());body.services=params.getAll('services');}}catch{return json({error:'Invalid request.'},400);}
  if(body?.company_website)return json({ok:true},200);
  const required=['name','email','company','message'];
  if(required.some(k=>typeof body?.[k]!=='string'||!body[k].trim())||body?.privacy!=='on')return json({error:'Please complete all required fields and accept the privacy notice.'},400);
  const clean=(v:string,max:number)=>v.trim().replace(/[\u0000-\u001f\u007f]/g,'').slice(0,max);
  const name=clean(body.name,120),email=clean(body.email,254),company=clean(body.company,160),message=clean(body.message,5000);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<20)return json({error:'Please provide a valid email address and a project description of at least 20 characters.'},400);
  const allowed=['seo','google-ads','market-research','web-development','email-marketing','website-care'];
  const website=clean(String(body.website||''),300);if(website){try{const parsed=new URL(website);if(parsed.protocol!=='https:'&&parsed.protocol!=='http:')return json({error:'Please provide a valid website URL.'},400);}catch{return json({error:'Please provide a valid website URL.'},400);}}
  const selected=Array.isArray(body.services)?body.services.filter((s:unknown)=>typeof s==='string'&&allowed.includes(s)).slice(0,6):[];
  if(!selected.length)return json({error:'Please select at least one service.'},400);
  const key=email.toLowerCase()+':'+message.slice(0,80);const sentAt=recent.get(key);
  if(sentAt&&now-sentAt<60000)return json({error:'This enquiry was already received. Please wait before sending it again.'},409);
  const lines=['Name: '+name,'Business email: '+email,'Company: '+company,'Website: '+website,'Phone: '+clean(String(body.phone||''),40),'Budget: '+clean(String(body.budget||''),80),'Services: '+selected.join(', '),'',message];
  const mail=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:'Bearer '+env.RESEND_API_KEY,'content-type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM_EMAIL,to:[env.CONTACT_TO_EMAIL],reply_to:email,subject:'Website enquiry — '+company,text:lines.join('\n')})});
  if(!mail.ok)return json({error:'Your enquiry could not be delivered. Please try again later.'},502);
  recent.set(key,now);return json({ok:true},200);
 }
 return env.ASSETS.fetch(request);
}};
