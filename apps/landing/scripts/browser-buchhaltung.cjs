// Offline browser acceptance test against the actual Angular static output.
// Run with an existing Playwright and CHROME_BIN. Never submit the contact form.
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]||'dist/landing/browser');
const out=path.resolve(process.argv[3]||'qa');
fs.mkdirSync(out,{recursive:true});
const locales=[
  ['/faelle/','/faelle/buchhaltung/','Buchhaltung','/en/cases/accounting/'],
  ['/en/cases/','/en/cases/accounting/','Accounting','/faelle/buchhaltung/'],
];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://127.0.0.1').pathname;
 if(name.endsWith('/')) name+='index.html';
 const file=path.resolve(dir,'.'+name);
 if(req.method!=='GET'||!file.startsWith(dir+path.sep)||!mime[path.extname(file)]||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});
const checkLayout=async p=>{
 const bad=await p.evaluate(()=>Array.from(document.querySelectorAll('app-buchhaltung *:not(.sr),app-header *:not(.skip-link),app-site-footer *')).filter(n=>{
    const r=n.getBoundingClientRect();
    return r.width>0&&(r.left< -1||r.right>innerWidth+1);
 }).map(n=>n.localName+' '+n.className).slice(0,10));
 assert.deepEqual(bad,[]);
};
const contrast=(a,b)=>{
 const lum=rgb=>rgb.match(/\d+/g).slice(0,3).map(v=>v/255).reduce((s,v,i)=>s+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
 const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-background-networking']});
 console.log('Chrome',browser.version());
 try{
  for(const routes of locales)for(const width of [320,390,1280]){
   const label=routes[2]==='Buchhaltung'?'de':'en';
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   page.setDefaultTimeout(6000);
   console.log('Testing',label,width);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',msg=>{if(msg.type()==='error'&&msg.text().includes('NG0'))errors.push(msg.text())});
   await page.route('**/*',r=>r.request().url().startsWith(origin+'/')&&r.request().method()==='GET'?r.continue():r.abort());
   await page.goto(origin+routes[0]);
   await page.locator('main a[href="'+routes[1]+'"]').click();
   await page.waitForURL(origin+routes[1]);
   await page.locator('app-buchhaltung h1').waitFor();
   assert.equal(await page.locator('h1').innerText(),routes[2]);
   await checkLayout(page);
   await page.locator('app-buchhaltung .case-cover-photo').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   await page.screenshot({path:path.join(out,label+'-'+width+'.png')});
   const sectionShot=async id=>{
    const section=page.locator('#'+id);
    const box=await section.boundingBox();
    await page.setViewportSize({width,height:Math.ceil(box.height)+175});
    await section.evaluate(n=>n.scrollIntoView({block:'start'}));
    await page.screenshot({path:path.join(out,label+'-'+id+'.png')});
    await page.setViewportSize({width,height:900});
   };
   assert.equal(await page.locator('.nav-links .is-active').getAttribute('href'),routes[0]);
   assert.equal(await page.locator('.language-link').getAttribute('href'),routes[3]);
   if(width<1080){
    const toggle=page.locator('.nav-toggle');
    await toggle.press('Enter');
    await page.waitForSelector('.nav-toggle[aria-expanded="true"]');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.nav-toggle[aria-expanded="false"]');
    assert(await toggle.evaluate(el=>el===document.activeElement));
   }
   const summary=page.locator('#datev .more > summary');
   const datev=page.locator('#datev article:visible'),fava=page.locator('#fava article:visible');
   assert.equal(await datev.count(),3); assert.equal(await fava.count(),3);
   await page.locator('a[href$="#pruefung"]').first().click();
   await page.waitForURL('**/#pruefung');
   assert((await page.locator('#pruefung').boundingBox()).y>=69);
   const proof=page.locator('#pruefung summary');
   await proof.press('Enter');assert.equal(await page.locator('.proof[open]').count(),1);
   const draft=page.locator('#pruefung .capture img');
   await draft.scrollIntoViewIfNeeded();
   await draft.evaluate(img=>img.decode());
   assert.equal(await draft.evaluate(img=>img.naturalWidth),716);
   if(width===1280)await sectionShot('pruefung');
   const source=await page.locator('#pruefung .source').getAttribute('href');
   assert.equal((await page.request.get(origin+source)).status(),200);
   await proof.press('Space');assert.equal(await page.locator('.proof[open]').count(),0);
   await page.locator('#kosit summary').first().press('Enter');
   assert(await page.locator('#kosit .source').first().isVisible());
   await page.locator('#kosit summary').nth(1).press('Space');
   assert(await page.locator('#kosit pre').isVisible());
   await checkLayout(page);
   if(width===390)await sectionShot('kosit');
   await page.locator('app-buchhaltung .case-cover[href$="#camt"]').click();
   await page.waitForURL('**/#camt');
   assert.equal(await page.locator('#camt article:visible').count(),3);
   assert.equal(await page.locator('#camt .more').count(),0);
   if(width===1280)await sectionShot('camt');
   await page.locator('app-buchhaltung nav a[href$="#datev"]').click();
   await page.waitForURL('**/#datev');
   await page.locator('#datev article summary').nth(2).focus();
   await page.keyboard.press('Tab');
   assert(await summary.evaluate(el=>el===document.activeElement&&el.matches(':focus-visible')&&getComputedStyle(el).outlineStyle==='solid'));
   for(let i=0;i<2;i++){
    await page.keyboard.press('Enter');
    assert.equal(await datev.count(),5);assert.equal(await fava.count(),3);
    await page.keyboard.press('Tab');
    assert(await page.locator('#datev .more article summary').first().evaluate(el=>el===document.activeElement));
    await page.keyboard.press('Shift+Tab');await page.keyboard.press('Space');
    assert.equal(await datev.count(),3);
   }
   const intake=page.locator('#n8n .more > summary');
   await intake.press('Enter');assert.equal(await page.locator('#n8n article:visible').count(),6);
   const replay=page.locator('#n8n .more article').nth(1);
   await replay.locator('summary').press('Enter');
   await replay.locator('img').scrollIntoViewIfNeeded();
   await replay.locator('img').evaluate(img=>img.decode());
   assert.equal(await replay.locator('img').evaluate(img=>img.naturalWidth),986);
   await intake.press('Space');assert.equal(await page.locator('#n8n article:visible').count(),3);
   const more=page.locator('#fava .more > summary');
   await more.press('Enter');assert.equal(await fava.count(),6);
   await summary.press('Space');assert.equal(await datev.count(),5);assert.equal(await fava.count(),6);
   await checkLayout(page);
   await summary.press('Enter');assert.equal(await datev.count(),3);assert.equal(await fava.count(),6);
   await more.press('Space');assert.equal(await fava.count(),3);
   await more.press('Space');assert.equal(await fava.count(),6);
   if(width===1280)await sectionShot('fava');
   const action=page.locator('#fava article summary').nth(3);
   await action.press('Enter');
   assert(await page.locator('#fava article small').nth(3).isVisible());
   await action.press('Space');
   assert(!(await page.locator('#fava article small').nth(3).isVisible()));
   await page.locator('#fragen summary').first().press('Enter');await checkLayout(page);
   const cta=page.locator('.contact button');await cta.press('Enter');
   await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
   await page.getByRole('dialog').waitFor({state:'hidden'});
   await page.waitForFunction(()=>document.activeElement?.matches('.contact button'));
   const pairs=await page.evaluate(()=>['h1','.lead','figcaption','.delta','.tag','article p','article strong','.btn-primary','.more summary','.result','small'].map(selector=>{
    const el=document.querySelector('app-buchhaltung '+selector);
    let n=el;
    while(n&&getComputedStyle(n).backgroundColor==='rgba(0, 0, 0, 0)')n=n.parentElement;
    return [selector,getComputedStyle(el).color,getComputedStyle(n).backgroundColor];
   }));
   const ratios=pairs.map(([s,a,b])=>[s,contrast(a,b)]);
   for(const [key,value] of ratios)assert(value>=4.5,key+' '+value);
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');
   await checkLayout(page);
   if(width<1080){
    await page.locator('.nav-toggle').press('Enter');
    await page.waitForSelector('.nav-toggle[aria-expanded="true"]');
    await checkLayout(page);
    await page.keyboard.press('Escape');
   }
   await page.goto(origin+routes[1]+'#fava');
   await page.waitForFunction(()=>document.querySelector('#fava')?.getBoundingClientRect().top<160);
   assert((await page.locator('#fava').boundingBox()).y>=69);
   assert.deepEqual(errors,[]);
   console.log('PASS',label,width,'gallery, direct anchor, keyboard, focus, independent 3+2/3+3, FAQ, contact + Escape, reflow at 100/200% text; minimum contrast',Math.min(...ratios.map(x=>x[1])).toFixed(2));
   await page.close();
  }
 }catch(e){
  for(const ctx of browser.contexts())for(const p of ctx.pages()){
   console.error('Last URL',p.url(),'focus',await p.evaluate(()=>document.activeElement?.className));
   await p.screenshot({path:path.join(out,'failure.png')}).catch(()=>{});
  }
  throw e;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
