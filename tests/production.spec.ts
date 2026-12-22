import {test,expect} from '@playwright/test';
test.setTimeout(240000);
const routes=['/','/services/','/services/seo/','/services/google-ads/','/services/market-research/','/services/web-development/','/services/email-marketing/','/services/website-care/','/work/','/work/lumea-pungilor/','/work/grand-media-print/','/about/','/contact/','/impressum/','/privacy/','/cookies/','/de/','/de/services/','/de/services/seo/','/de/services/google-ads/','/de/services/market-research/','/de/services/web-development/','/de/services/email-marketing/','/de/services/website-care/','/de/work/','/de/work/lumea-pungilor/','/de/work/grand-media-print/','/de/about/','/de/contact/','/de/impressum/','/de/privacy/','/de/cookies/'];
for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
 test('all routes load without horizontal overflow at '+width+'px',async({page})=>{
  await page.setViewportSize({width,height:900});const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  for(const route of routes){const response=await page.goto(route);expect(response?.status(),route).toBe(200);await expect(page.locator('h1'),route).toHaveCount(1);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),route).toBe(true);}
  expect(errors).toEqual([]);
 });
}
test('mobile navigation opens and closes accessibly',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/');const toggle=page.locator('.menu-toggle');await expect(toggle).toHaveAttribute('aria-label','Open menu');await toggle.click();await expect(toggle).toHaveAttribute('aria-expanded','true');await expect(toggle).toHaveAttribute('aria-label','Close menu');await page.keyboard.press('Escape');await expect(toggle).toHaveAttribute('aria-expanded','false');await expect(toggle).toHaveAttribute('aria-label','Open menu');});
test('contact form validates required data and does not fake success when unconfigured',async({page})=>{await page.goto('/contact/');await page.getByLabel('Full name').fill('Test Person');await page.getByLabel('Business email').fill('test@example.com');await page.getByLabel('Company').fill('Test Co');await page.getByLabel('Tell us about your project').fill('We need help improving our B2B website and search visibility.');await page.getByLabel('Search engine optimisation').check();await page.getByLabel(/I have read the privacy/).check();await page.getByRole('button',{name:/Send enquiry/}).click();await expect(page.getByRole('status')).toContainText(/not configured|could not be sent/i);});
test('contact form blocks incomplete submissions',async({page})=>{await page.goto('/contact/');await page.getByRole('button',{name:/Send enquiry/}).click();expect(await page.locator('#contact-form :invalid').count()).toBeGreaterThan(0);});
test('contact form success path uses a mocked API without sending email',async({page})=>{
 let payload:any;
 await page.route('**/api/contact',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true})});});
 await page.goto('/contact/');
 await page.getByLabel('Full name').fill('Preview QA');
 await page.getByLabel('Business email').fill('qa@example.com');
 await page.getByLabel('Company').fill('Sévant QA');
 await page.getByLabel('Website (optional)').fill('https://example.com');
 await page.getByLabel('Phone (optional)').fill('+49 30 123456');
 await page.getByLabel('Estimated budget (optional)').selectOption('5000-10000');
 await page.getByLabel('Tell us about your project').fill('We are testing the enquiry flow with a mocked email provider and no real delivery.');
 await page.getByLabel('Search engine optimisation').check();
 await page.getByLabel(/I have read the privacy/).check();
 await page.getByRole('button',{name:/Send enquiry/}).click();
 await expect(page.getByRole('status')).toContainText('Thank you. Your enquiry has been sent.');
 expect(payload.name).toBe('Preview QA');expect(payload.services).toContain('seo');expect(payload.website).toBe('https://example.com');expect(payload.phone).toBe('+49 30 123456');expect(payload.budget).toBe('5000-10000');
});
test('language switcher preserves the current page in both languages',async({page})=>{
 await page.goto('/services/seo/');
 const menu=page.locator('.menu-toggle');
 if(await menu.isVisible()) await menu.click();
 await page.getByRole('link',{name:'DE',exact:true}).click();
 await expect(page).toHaveURL(/\/de\/services\/seo\/$/);
 if(await menu.isVisible()) await menu.click();
 await page.getByRole('link',{name:'EN',exact:true}).click();
 await expect(page).toHaveURL(/\/services\/seo\/$/);
});
test('cookie preferences dialog opens and closes',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Cookie preferences'}).click();
 await expect(page.locator('.cookie-dialog')).toBeVisible();
 await page.locator('.cookie-dialog').getByRole('button',{name:'Close'}).click();
 await expect(page.locator('.cookie-dialog')).not.toBeVisible();
});
test('homepage navigation, service and footer links resolve',async({page,request})=>{
 await page.goto('/');
 const hrefs=await page.locator('a[href^="/"]').evaluateAll(links=>links.map(link=>link.getAttribute('href')).filter((href):href is string=>href!==null));
 for(const href of hrefs){const url=new URL(href,'http://127.0.0.1:8787');const response=await request.get(url.origin+url.pathname);expect(response.status(),href).toBe(200);}
});
test('proposal gallery remains available outside public navigation',async({page})=>{await page.goto('/internal/proposals/');await expect(page.locator('.concept-card')).toHaveCount(11);await expect(page.locator('.site-header')).toHaveCount(0);});
test('unknown paths return a real 404',async({page})=>{expect((await page.goto('/this-route-does-not-exist/'))?.status()).toBe(404);});
test('preview build is noindex by default',async({page})=>{await page.goto('/');await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);});

test('capture full-page screenshots at mobile, tablet and desktop breakpoints',async({page},testInfo)=>{
 if(testInfo.project.name!=='chromium') test.skip();
 const sizes=[['mobile',390,844],['tablet',768,1024],['desktop',1440,1000],['large-desktop',1920,1080]] as const;
 for(const [device,width,height] of sizes){
  await page.setViewportSize({width,height});
  for(const route of routes){
   const response=await page.goto(route);expect(response?.status(),route).toBe(200);
   await page.evaluate(async()=>{document.documentElement.style.scrollBehavior='auto';const step=Math.max(window.innerHeight,400);for(let y=0;y<document.documentElement.scrollHeight;y+=step){window.scrollTo(0,y);await new Promise(resolve=>setTimeout(resolve,150));}window.scrollTo(0,0);});
   await page.waitForTimeout(650);
   const name=route==='/'?'home':route.split('/').filter(Boolean).join('-');
   await page.screenshot({path:testInfo.outputPath('screenshots/'+device+'/'+name+'.png'),fullPage:true});
  }
 }
});

test('core content and navigation remain available without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const page=await context.newPage();await page.goto(baseURL+'/');
 await expect(page.locator('h1')).toContainText('Your reputation deserves');
 await expect(page.getByRole('link',{name:'Services'})).toBeVisible();
 await context.close();
});
test('reduced-motion preference disables hero animation',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 expect(await page.locator('.hero h1').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
});

test('CSS, JavaScript, image and font requests load on English and German pages',async({page})=>{
 const failures:string[]=[];
 const relevant=new Set(['stylesheet','script','image','font']);
 page.on('response',response=>{
  const type=response.request().resourceType();
  if(relevant.has(type)&&response.status()>=400) failures.push(`${response.status()} ${type} ${response.url()}`);
 });
 page.on('requestfailed',request=>{
  const type=request.resourceType();
  if(relevant.has(type)) failures.push(`${type} ${request.url()} ${request.failure()?.errorText||'request failed'}`);
 });
 for(const route of ['/','/de/','/contact/','/de/contact/']){
  await page.goto(route);
  await page.waitForLoadState('networkidle');
 }
 expect(failures).toEqual([]);
});

test('direct service and case-study URLs survive browser refresh',async({page})=>{
 for(const route of ['/services/seo/','/work/lumea-pungilor/','/de/services/google-ads/','/de/work/grand-media-print/']){
  expect((await page.goto(route))?.status(),route).toBe(200);
  expect([200,304],route+' refresh').toContain((await page.reload())?.status());
  await expect(page.locator('h1'),route).toHaveCount(1);
 }
});

test('mobile navigation initializes before first paint without layout shift',async({page,browserName})=>{
 test.skip(browserName!=='chromium','The Layout Instability API is only measured in Chromium.');
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>{
  (window as any).__measuredCLS=0;
  if('PerformanceObserver' in window&&PerformanceObserver.supportedEntryTypes.includes('layout-shift')){
   new PerformanceObserver(list=>{
    for(const entry of list.getEntries() as any[]){
     if(!entry.hadRecentInput)(window as any).__measuredCLS+=entry.value;
    }
   }).observe({type:'layout-shift',buffered:true});
  }
 });
 await page.goto('/');
 await page.waitForTimeout(1200);
 const cls=await page.evaluate(()=>Number((window as any).__measuredCLS||0));
 expect(cls).toBeLessThan(0.1);
});

test('contact consent checkbox stays aligned at mobile and desktop widths',async({page})=>{
 const consent=page.locator('.privacy-check');
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/contact/');
  await expect(consent).toHaveCSS('display','flex');
  await expect(consent).toHaveCSS('text-align','left');
 }
});
