import type { APIRoute } from 'astro';
export const prerender=true;
export const GET:APIRoute=()=>{
 const indexable=import.meta.env.PUBLIC_INDEXABLE==='true';
 const base=import.meta.env.PUBLIC_SITE_URL;
 const body=indexable?'User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base.replace(/\/$/,'')+'/sitemap.xml\n':''):'User-agent: *\nDisallow: /\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};