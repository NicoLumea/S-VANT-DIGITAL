import type { APIRoute } from 'astro';
export const prerender=true;
const paths=['/','/services/','/services/seo/','/services/google-ads/','/services/market-research/','/services/web-development/','/services/email-marketing/','/services/website-care/','/work/','/work/lumea-pungilor/','/work/grand-media-print/','/about/','/contact/','/impressum/','/privacy/','/cookies/','/de/','/de/services/','/de/services/seo/','/de/services/google-ads/','/de/services/market-research/','/de/services/web-development/','/de/services/email-marketing/','/de/services/website-care/','/de/work/','/de/work/lumea-pungilor/','/de/work/grand-media-print/','/de/about/','/de/contact/','/de/impressum/','/de/privacy/','/de/cookies/'];
export const GET:APIRoute=()=>{
 const base=(import.meta.env.PUBLIC_SITE_URL||'').replace(/\/$/,'');
 const indexable=import.meta.env.PUBLIC_INDEXABLE==='true'&&!!base;
 const body=indexable?'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+base+p+'</loc></url>').join('')+'</urlset>':'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>';
 return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};