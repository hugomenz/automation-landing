// Run against actual prerender output, with Playwright available in the QA environment.
// No contact submission or network access outside the local preview.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const dist=path.resolve(process.argv[2]||'dist/landing/browser'),out=path.resolve(process.argv[3]||'qa-mobile');
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jfif':'image/jpeg','.woff2':'font/woff2'};
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://127.0.0.1').pathname;if(name.endsWith('/'))name+='index.html';
 const file=path.resolve(dist,'.'+name);
 if(req.method!=='GET'||!file.startsWith(dist+path.sep)||!fs.existsSync(file)||!MIME[path.extname(file)]){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':MIME[path.extname(file)],'Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});
const fontCache=process.env.QA_FONT_CACHE;
const cases=[['de','/','/faelle/','/faelle/buchhaltung/','/faelle/n8n/rechnungsabgleich/','zusammenarbeit'],['en','/en/','/en/cases/','/en/cases/accounting/','/en/cases/n8n/invoice-review/','working-together']];
const viewports=[[320,720],[390,844],[768,1024],[1366,900]];
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try {
  browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/chromium',args:['--disable-background-networking']});
  const origin='http://127.0.0.1:'+server.address().port;
  for(const [lang,home,catalogue,accounting,detail,offer] of cases)for(const [width,height] of viewports){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(route.request().method()!=='GET')return route.abort();
    if(url.origin===origin)return route.continue();
    if(fontCache&&url.origin==='https://fonts.gstatic.com'&&/^\/s\/ibmplex(mono|sans)\/v\d+\/[\w-]+\.woff2$/.test(url.pathname)){
      const file=path.resolve(fontCache,path.basename(url.pathname));
      if(fs.existsSync(file))return route.fulfill({path:file,contentType:'font/woff2',headers:{'Access-Control-Allow-Origin':'*'}});
    }
    return route.abort();
   });
   const shot=async label=>{await page.screenshot({path:path.join(out,lang+'-'+width+'-'+label+'.png')});};
   const open=async route=>{const response=await page.goto(origin+route);if(response)assert.equal(response.status(),200);await page.locator('h1').waitFor();await page.waitForFunction(()=>document.documentElement.style.getPropertyValue('--header-offset'));await page.evaluate(()=>document.fonts.ready);};
   const layout=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,'horizontal overflow');
   const jump=async id=>{await page.locator('.header-sections').click();await page.locator('.header-section-menu a[href$="#'+id+'"]').click();await page.waitForFunction(id=>location.hash==='#'+id,id);await page.waitForFunction(id=>document.querySelector('.header-sections').dataset.current===id,id);};
   await open(home);
   await page.locator('#examples .case-preview').first().evaluate(img=>img.decode());
   if(width>760) await page.locator('.hero-portrait img').evaluate(async img=>{await img.decode(); if(!img.naturalWidth) throw Error('Portrait failed to decode');});
   assert.equal(await page.locator('#examples .case-cover').count(),3);
   assert.equal(await page.locator('.platform-band nav a').count(),7);
   assert.equal(await page.locator('#examples .case-result').first().innerText(),lang==='de'?'+15 € Abweichung · nicht gebucht':'+15 € discrepancy · not posted');
   if(width===390){const result=await page.locator('#examples .case-result').first().boundingBox();assert(result.y+result.height<=height,'First real result must appear in first viewport: '+JSON.stringify(result));}
   await layout();await shot('home');
   if(width<=1080){
    const select=page.locator('.header-sections');
    assert(await select.isVisible());assert(await page.locator('.quick-contact').isVisible());
    await page.evaluate(()=>document.querySelector('#examples').scrollIntoView());
    await page.waitForFunction(()=>document.querySelector('.header-sections').dataset.current==='examples');
    assert.equal(new URL(page.url()).hash,'','manual scroll must not write hash');
    await shot('examples');
    if(width===390) {
      for(let n=1;n<=4;n++){
        await page.evaluate(n=>window.scrollTo(0,n*innerHeight),n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        await shot('scroll-'+n);
        console.log(lang,width,'scroll',n,await page.evaluate(()=>({y:scrollY,current:document.querySelector('.header-sections').dataset.current,header:document.querySelector('app-header').getBoundingClientRect().height})));
      }
    }
    await select.focus();
    await select.press('ArrowDown');
    await page.waitForFunction(()=>document.activeElement?.matches('.header-section-menu a'));
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href').split('#').pop()),offer);
    await page.keyboard.press('Enter');
    await page.waitForFunction(id=>location.hash==='#'+id,offer);
    await page.waitForFunction(id=>document.querySelector('.header-sections').dataset.current===id,offer);
    const top=await page.locator('#'+offer).evaluate(el=>({top:el.getBoundingClientRect().top,header:document.querySelector('app-header').getBoundingClientRect().bottom}));
    assert(top.top>=top.header-1&&top.top<=top.header+24,JSON.stringify(top));
    assert.equal(await page.evaluate(()=>document.activeElement.id),offer);
    await shot('offer');
    await jump('examples');
    await page.goBack();
    await page.waitForFunction(id=>location.hash==='#'+id&&document.querySelector('.header-sections').dataset.current===id,offer);
    await page.reload();await page.waitForFunction(id=>document.querySelector('.header-sections').dataset.current===id,offer);
    await page.locator('.quick-contact').click();
    await page.locator('app-contact-dialog [role=dialog]:visible, app-contact-dialog dialog[open]').first().waitFor();
    await shot('contact');
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>document.activeElement.classList.contains('quick-contact'));
   } else {await page.evaluate(()=>document.querySelector('#examples').scrollIntoView());await shot('examples');}
   await open(home+'#studio');
   await page.locator('#studio').waitFor({state:'visible'});
   await open(catalogue);await layout();
   if(width<=1080){await page.evaluate(()=>document.querySelector('#dolibarr').scrollIntoView());await page.waitForFunction(()=>document.querySelector('.header-sections').dataset.current==='dolibarr');await shot('catalogue');}
   await open(accounting);await layout();await shot('accounting');
   if(width<=1080){await jump('fragen');await shot('approval');}
   await open(accounting+'#datev');
   await page.locator('#datev').waitFor({state:'visible'});
   await open(detail);await layout();
   const original=page.locator('.flow-intro .btn');
   await original.click();
   const viewer=page.locator('dialog[open]');
   await viewer.waitFor();await shot('original');
   await page.keyboard.press('Escape');
   await viewer.waitFor({state:'hidden'});
   assert.equal(await original.evaluate(el=>document.activeElement===el),true);
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');await layout();await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
   assert.deepEqual(errors,[]);await page.close();
   console.log(lang,width,'PASS');
  }
 }finally{await browser?.close();server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
