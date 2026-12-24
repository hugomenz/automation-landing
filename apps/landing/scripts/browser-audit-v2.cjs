// Locally served prerender output only. Contact traffic is intercepted before network I/O.
// Run: CHROME_BIN=/path/to/chrome node scripts/browser-audit-v2.cjs dist/landing/browser /tmp/qa [before]
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const root=path.resolve(process.argv[2]||'dist/landing/browser'),out=path.resolve(process.argv[3]||'qa-audit'),before=process.argv[4]==='before';
const widths=[320,360,390,430,768,1024,1366,1920],shots=new Set([320,390,768,1366]),results=[];
const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',woff2:'font/woff2',txt:'text/plain'};
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{
 let f=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(f.endsWith('/'))f+='index.html';f=path.resolve(root,'.'+f);
 if(req.method!=='GET'||!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(f).slice(1)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
});
const visibleControls=()=>{
 const selector='a[href],button:not([disabled]),summary,select,input:not([type=hidden]),textarea';
 return [...document.querySelectorAll('app-header '+selector.split(',').join(',app-header ')+',main '+selector.split(',').join(',main '))].filter(e=>{
   if(e.closest('.skip-link,[hidden],dialog:not([open])')||!e.checkVisibility({checkVisibilityCSS:true}))return false;
   if(e.closest('details:not([open])') && e.tagName!=='SUMMARY')return false;
   return e.getClientRects().length>0;
 }).map(e=>e.innerText?.trim()||e.getAttribute('aria-label')||e.tagName);
};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--disable-background-networking']});
 let passed=0;
 try{
 for (const de of [true,false]) for(const width of widths) {
  const lang=de?'de':'en',home=de?'/':'/en/',height=width<440?(width===320?720:844):width<1000?1024:900;
  const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});const page=await ctx.newPage();page.setDefaultTimeout(7500);
  const errors=[];const intercepted=[];let respond;
  page.on('pageerror',e=>errors.push(String(e)));
  await ctx.route('**/*',async r=>{
    const req=r.request(),url=new URL(req.url());
    if(req.method()==='POST' && url.hostname==='hook.eu1.make.com'){
      const payload=req.postDataJSON();intercepted.push(payload);
      if(!respond) return r.abort();
      return respond(r);
    }
    if(req.method()==='GET' && url.hostname==='fonts.gstatic.com' && process.env.FONT_CACHE){
      const f=path.join(process.env.FONT_CACHE,path.basename(url.pathname));
      if(fs.existsSync(f))return r.fulfill({path:f,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'font/woff2'}});
    }
    if(req.method()!=='GET'||url.origin!==origin)return r.abort();
    return r.continue();
  });
  const result={lang,width,mode:before?'before':'after'};
  const open=async p=>{await page.goto(origin+p,{waitUntil:'networkidle'});};
  const shot=async label=>{if(shots.has(width))await page.screenshot({path:path.join(out,lang+'-'+width+'-'+label+'.png'),animations:'disabled'});};
  try{
   await open(home);
   await page.evaluate(()=>document.fonts.ready);
   result.plexLoaded=await page.evaluate(()=>Array.from(document.fonts).some(f=>f.family.includes('Plex Sans')&&f.status==='loaded'));
   if(process.env.FONT_CACHE)assert(result.plexLoaded,'real IBM Plex Sans must load');
   result.controls=(await page.evaluate(visibleControls)).length;
   result.overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   await shot('home');await page.locator('#examples').evaluate(el=>el.scrollIntoView({block:'start'}));await shot('examples');
   if(!before){
    assert.equal(result.controls,width<=1080?13:16,'control budget');assert.equal(result.overflow,false,'horizontal overflow');
    assert.equal(await page.locator('.service-links a').count(),4);assert.equal(await page.locator('#examples article').count(),3);
    for(const card of await page.locator('#examples article').all())assert.equal(await card.locator('a,button').count(),1);
    assert.equal(await page.locator('.platform-band a,.platform-band button').count(),0);
    for(const img of await page.locator('#examples .case-preview').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
    const dolibarr=page.locator('#examples #dolibarr-order'),crop=dolibarr.locator('.case-window'),img=crop.locator('img');
    assert.match(await img.getAttribute('src'),/dolibarr-order-list.png$/);
    const visibleArea=await crop.evaluate(el=>{const b=el.getBoundingClientRect(),im=el.querySelector('img').getBoundingClientRect();const scale=im.width/1280;return [(b.left-im.left)/scale,(b.right-im.left)/scale,(b.bottom-im.top)/scale];});
    assert(visibleArea[0]<20 && visibleArea[1]>=329 && visibleArea[1]<950 && visibleArea[2]>=246,'original count and reference are inside crop');
    if(shots.has(width)){await dolibarr.scrollIntoViewIfNeeded();await dolibarr.screenshot({path:path.join(out,lang+'-'+width+'-order.png'),animations:'disabled'});}
    if(width<=1080){
      const menu=page.locator('.home-header .nav-toggle');await menu.click();await page.keyboard.press('Escape');
      assert(await menu.evaluate(e=>document.activeElement===e));await menu.click();
      const together=de?'zusammenarbeit':'working-together';
      await page.locator('.home-section-list a[href$="#examples"]').click();
      await page.waitForFunction(()=>location.hash==='#examples'&&document.activeElement.id==='examples');
      await menu.click();await page.locator('.home-section-list a[href$="#'+together+'"]').click();
      await page.waitForFunction(id=>location.hash==='#'+id,together);
      await page.goBack();await page.waitForFunction(()=>location.hash==='#examples');
      await page.reload();await page.waitForFunction(()=>document.querySelector('.nav-toggle').dataset.current==='examples');
      const pos=await page.locator('#examples').evaluate(e=>e.getBoundingClientRect().top-document.querySelector('app-header').getBoundingClientRect().bottom);assert(pos>=-2&&pos<=55,'anchor offset '+pos);
      await page.locator('.quick-contact').click();await page.locator('[role="dialog"]').waitFor();await page.waitForFunction(()=>document.activeElement?.id==='contact-dialog-title');
      await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.classList.contains('quick-contact'));
    }
    if(width===390||width===1366){
      await open(home+'#studio');assert(await page.locator('#studio').isVisible());
      const catalogue=de?'/faelle/':'/en/cases/';
      await open(catalogue);assert.equal(await page.locator('[data-designer-archive]').evaluate(e=>e.open),false);
      assert.equal(await page.locator('[data-designer-archive] a:visible').count(),0);
      for(const id of ['cases','dolibarr','mistral-workflows','power-automate-workflows']){
        await open(catalogue+'#'+id);assert(await page.locator('#'+id).isVisible());
      }
      assert.equal(await page.locator('[data-designer-archive] a:visible').count(),8);
      if(width===390) {
        const accounting=de?'/faelle/buchhaltung/':'/en/cases/accounting/';
        await open(accounting);const sections=page.locator('.header-sections');
        await sections.focus();await sections.press('ArrowDown');await page.waitForFunction(()=>document.activeElement?.matches('.header-section-menu a'));
        await page.keyboard.press('Escape');assert(await sections.evaluate(e=>document.activeElement===e));
        await sections.click();await page.locator('.header-section-menu a[href$="#fragen"]').click();
        await page.waitForFunction(()=>location.hash==='#fragen');
        await open(accounting+'#datev');assert(await page.locator('#datev').isVisible());
      }
      // Verify the actual case entry points, not just the topic picker.
      await open(home);
      const proofPaths=await page.locator('#examples article .case-cover').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
      for(const [idx,expectedTopic] of [[1,'erp-order'],[2,'n8n-repair']]) {
        await open(proofPaths[idx]);
        for(const entry of [page.locator('app-header .quick-contact:visible,app-header .desktop-contact:visible').first(),page.locator('.final-cta button').first()]){
          await entry.click();const choice=page.locator('[role=dialog] select');await choice.waitFor();assert.equal(await choice.inputValue(),expectedTopic,'case CTA '+expectedTopic);
          await page.keyboard.press('Escape');
        }
      }
      if(width===390) {
        const ids=['e-invoice','invoice-mail','receipt-journal','webhook-replay','delivery-note-ocr','field-audio','power-automate-form-intake','power-automate-attachment-intake','power-automate-reconciliation'];
        const resolved=[];
        for(const id of ids){
          await open(home+'#'+id);await page.waitForFunction(h=>location.pathname!==h,home);
          const target=page.url();resolved.push(target);await page.reload();assert.equal(page.url(),target);
          if(id.startsWith('power-automate-')){const link=page.locator('#'+id+' a');assert(await link.isVisible());assert.match(await link.getAttribute('href'),/power-automate/);}
        }
        assert.equal(new Set(resolved).size,ids.length);
      }
      // Resolve the detail from the real link (German slug is not assumed).
      await open(home);await page.locator('#examples article').first().locator('a').click();
      const original=page.locator('.flow-intro .btn, .workflow-original').first();await original.click();await page.locator('dialog[open]').waitFor();await shot('original');
      await page.keyboard.press('Escape');await page.locator('dialog[open]').waitFor({state:'hidden'});assert(await original.evaluate(e=>document.activeElement===e));
      const trigger=page.locator('app-header .quick-contact:visible,app-header .desktop-contact:visible').first();await trigger.click();
      const form=page.locator('[role="dialog"] form'),select=form.locator('select'),msg=form.locator('textarea');
      assert.equal(await select.inputValue(),'invoice-review');
      await msg.fill('A local test draft stays in this tab.');await page.keyboard.press('Escape');await trigger.click();assert.equal(await msg.inputValue(),'A local test draft stays in this tab.');
      await select.selectOption('erp-order');assert.equal(await msg.inputValue(),'');await select.selectOption('invoice-review');assert.equal(await msg.inputValue(),'A local test draft stays in this tab.');
      await form.locator('.discard').click();assert.equal(await msg.inputValue(),'');
      // Finish the old submission while a different human draft is in view.
      await form.locator('[formcontrolname=name]').fill('QA');await form.locator('[formcontrolname=email]').fill('qa@example.invalid');
      await msg.fill('The older invoice only for the local test.');
      let finishOld;
      const deferred=new Promise(resolve=>{finishOld=resolve;});
      respond=async r=>{await deferred;return r.fulfill({status:202,body:'local-test'});};
      await form.locator('[type=submit]').click();await page.waitForFunction(()=>document.querySelector('[role=dialog] fieldset').disabled);
      await page.locator('[role=dialog] .contact-dialog-close').focus();await page.keyboard.press('Shift+Tab');
      assert(await select.evaluate(e=>document.activeElement===e),'pending Shift+Tab ends on enabled topic selector');
      await page.keyboard.press('Tab');assert(await page.locator('[role=dialog] .contact-dialog-close').evaluate(e=>document.activeElement===e),'pending Tab wraps to close');
      assert(await page.locator('main').evaluate(e=>e.inert),'modal background inert');
      await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('main').inert);assert(await trigger.evaluate(e=>document.activeElement===e));
      await trigger.click();await select.selectOption('n8n-repair');
      const retained='A different n8n draft while the old request is pending.';
      await msg.fill(retained);assert(await form.locator('[type=submit]').isDisabled());await msg.focus();
      finishOld();await page.waitForFunction(()=>!document.querySelector('[role=dialog] [type=submit]').disabled);
      assert.equal(await select.inputValue(),'n8n-repair');assert.equal(await msg.inputValue(),retained);
      assert(await msg.evaluate(e=>document.activeElement===e));assert.equal(await form.locator('[role=status]').count(),0);
      await page.keyboard.press('Escape');
      await open((de?'/kontakt/':'/en/contact/')+'?topic=erp-order&unused=omit-this#private');
      const inline=page.locator('.contact-dialog.embedded');assert.equal(await page.locator('form').count(),1);
      const focusLink=page.locator('app-header .desktop-contact:visible,app-header .nav-cta:visible').first();
      if(!await focusLink.count())await page.locator('app-header .nav-toggle').click();
      await focusLink.click();assert.equal(await page.locator('[role="dialog"]').count(),0);
      assert.equal(await page.evaluate(()=>document.activeElement?.id),'contact-dialog-title');
      assert.equal(await inline.locator('select').inputValue(),'erp-order');
      await inline.locator('button[type=submit]').click();await page.waitForFunction(()=>document.activeElement?.getAttribute('formcontrolname')==='name');
      await inline.locator('[formcontrolname=name]').fill('QA');await inline.locator('[formcontrolname=email]').fill('qa@example.invalid');
      const note=inline.locator('textarea'),send=inline.locator('[type=submit]');
      await note.fill('Test process only, no real data.');respond=r=>r.fulfill({status:503,body:'local-test'});
      await send.click();await inline.locator('[role=alert]').last().waitFor();assert.equal(await note.inputValue(),'Test process only, no real data.');
      respond=async r=>{await new Promise(r=>setTimeout(r,200));return r.fulfill({status:202,body:'local-test'});};
      await send.dblclick({force:true});await inline.locator('[role=status]').waitFor();assert.equal(intercepted.length,3);
      assert.equal(intercepted[2].page_url,origin+(de?'/kontakt/':'/en/contact/'));assert.equal(intercepted[2].contact_context,'process-automation');assert.equal(intercepted[2].contact_variant,'erp-order');
      assert.equal(await note.inputValue(),'');assert.equal(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]).includes('qa@example.invalid')),false);
      await note.fill('Test process only, third accepted submission is not allowed.');
      await send.click();await inline.locator('[role=alert]').last().waitFor();assert.equal(intercepted.length,3);
      assert.equal(await note.inputValue(),'Test process only, third accepted submission is not allowed.');
      // Independent tab = clean session quota. Verify reopen and topic-switch-back while pending.
      const duplicateTab=await ctx.newPage();duplicateTab.setDefaultTimeout(7500);
      try {
        if(width===390&&de){
          await duplicateTab.goto(origin+'/kontakt/');const cs=duplicateTab.locator('.contact-dialog.embedded');
          await cs.locator('[formcontrolname=name]').fill('QA');await cs.locator('[formcontrolname=email]').fill('qa@example.invalid');
          await cs.locator('textarea').fill('Timeout test for a local service only.');
          let releaseTimeout;const held=new Promise(resolve=>{releaseTimeout=resolve;});respond=async r=>{await held;await r.abort().catch(()=>{});};
          await duplicateTab.clock.install();await cs.locator('[type=submit]').click();await duplicateTab.waitForFunction(()=>document.querySelector('fieldset').disabled);
          await duplicateTab.clock.fastForward(15100);await cs.getByRole('alert').waitFor();
          assert.match(await cs.getByRole('alert').textContent(),/Keine Bestätigung/);assert.match(await cs.locator('textarea').inputValue(),/Timeout test/);
          releaseTimeout();await duplicateTab.clock.resume();
        }
        await duplicateTab.goto(origin+home);await duplicateTab.locator('#examples article').first().locator('a').click();
        const entry=duplicateTab.locator('app-header .quick-contact:visible,app-header .desktop-contact:visible').first();
        const dialog=duplicateTab.locator('[role=dialog]'),topicPicker=dialog.locator('select'),note2=dialog.locator('textarea'),submit2=dialog.locator('[type=submit]');
        for(const switchBack of [false,true]) {
          await entry.click();await dialog.locator('[formcontrolname=name]').fill('QA');await dialog.locator('[formcontrolname=email]').fill('qa@example.invalid');
          const msg2='One invoice request in an isolated browser test.';await note2.fill(msg2);
          let release;const delay=new Promise(resolve=>{release=resolve;});respond=async r=>{await delay;return r.fulfill({status:202,body:'local-test'});};
          const previous=intercepted.length;await submit2.click();await duplicateTab.waitForFunction(()=>document.querySelector('[role=dialog] fieldset').disabled);
          await duplicateTab.keyboard.press('Escape');await entry.click();
          if(switchBack){await topicPicker.selectOption('erp-order');await topicPicker.selectOption('invoice-review');}
          assert.equal(await note2.inputValue(),msg2);await topicPicker.focus();release();
          await dialog.locator('[role=status]').waitFor();assert.equal(await note2.inputValue(),'');assert.equal(await topicPicker.inputValue(),'invoice-review');
          assert(await topicPicker.evaluate(e=>document.activeElement===e));await submit2.click();assert.equal(intercepted.length,previous+1);
          await duplicateTab.keyboard.press('Escape');
        }
      } finally {await duplicateTab.close();}
      result.contact='locally intercepted: stale 202 isolated; 503 retained; 202 cleared; duplicate and third acceptance blocked';await shot('contact-inline');
    }
    if(width===1366){
      // 200% zoom equivalent in layout pixels; independent enlarged text check.
      await page.setViewportSize({width:683,height:450});await open(home);await page.addStyleTag({content:'html {font-size:200% !important}'});await page.waitForTimeout(100);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'enlarged text overflow');
    }
    assert.deepEqual(errors,[],'client error');
   }
   passed++;console.log('PASS',lang,width,result.controls);
  }catch(e){result.error=String(e);console.error('FAIL',lang,width,e.stack||String(e));await page.screenshot({path:path.join(out,lang+'-'+width+'-failure.png')}).catch(()=>{});}
  finally{results.push(result);fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));await ctx.close();}
 }
 console.log(passed+'/'+results.length,browser.version());if(passed!==results.length)process.exitCode=1;
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
