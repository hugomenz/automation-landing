// Offline browser acceptance test against the actual Angular static output.
// Run with an existing Playwright and CHROME_BIN. Never submit the contact form.
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]||'dist/landing/browser');
const out=path.resolve(process.argv[3]||'qa');
fs.mkdirSync(out,{recursive:true});
const fontCache=process.env.QA_FONT_CACHE;
// Allow only the site's pre-fetched, unmodified Google Fonts files in offline QA.
async function serveLocal(page, origin) {
  await page.route('**/*',route=>{
    const {origin:host,pathname}=new URL(route.request().url());
    if(route.request().method()!=='GET') return route.abort();
    if(host===origin) return route.continue();
    if(fontCache && host==='https://fonts.gstatic.com' && /^\/s\/ibmplex(mono|sans)\/v\d+\/[\w-]+\.woff2$/.test(pathname)) {
      const file=path.resolve(fontCache,path.basename(pathname));
      if(fs.existsSync(file))return route.fulfill({path:file,contentType:'font/woff2',headers:{'Access-Control-Allow-Origin':'*'}});
    }
    return route.abort();
  });
}
const locales=[
  ['de','/','/faelle/buchhaltung/','/faelle/n8n/rechnungsabgleich/','/faelle/buchhaltung/buchung-stornieren/'],
  ['en','/en/','/en/cases/accounting/','/en/cases/n8n/invoice-review/','/en/cases/accounting/reverse-entry/'],
];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jfif':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://127.0.0.1').pathname;
 if(name.endsWith('/')) name+='index.html';
 const file=path.resolve(dir,'.'+name);
 if(req.method!=='GET'||!file.startsWith(dir+path.sep)||!mime[path.extname(file)]||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});

const layout = async page => {
  const overflow = await page.evaluate(() => {
    const outside = [...document.querySelectorAll('.page *,app-header *:not(.skip-link),app-site-footer *')].filter(el => {
      // The source can extend beyond the visible area only inside a clipped preview.
      const frame=el.closest('.case-window.has-area');
      if (el.matches('img.case-preview') && frame && getComputedStyle(frame).overflow==='hidden') return false;
      const b=el.getBoundingClientRect();
      return b.width>0 && (b.left < -1 || b.right>innerWidth+1);
    });
    return { extra: document.documentElement.scrollWidth-innerWidth,
      elements: outside.slice(0,5).map(n => n.localName+' '+n.className) };
  });
  assert.deepEqual(overflow,{extra:0,elements:[]}, JSON.stringify(overflow));
};
const textZoom = async page => {
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await layout(page);
  await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
};
const visibleFocus = async locator => {
  const result=await locator.evaluate(el=>el===document.activeElement && getComputedStyle(el).outlineStyle!=='none');
  assert(result,'Expected visible keyboard focus on '+locator);
};
const checkContrast = async page => {
  const pairs=await page.evaluate(()=>['h1','.hero-lead','.hero-actions button','.service-links a','.platform-band a','.more-cases summary','.capture-link','.case-cover-action','.case-cover-summary p'].flatMap(selector=>{
    const el=document.querySelector(selector);
    if(!el)return [];
    let n=el;
    while(n && getComputedStyle(n).backgroundColor==='rgba(0, 0, 0, 0)')n=n.parentElement;
    return [[selector,getComputedStyle(el).color,getComputedStyle(n).backgroundColor]];
  }));
  const luminance=rgb=>rgb.match(/\d+/g).slice(0,3).map(v=>v/255).reduce((s,v,i)=>s+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
  for(const [key,a,b] of pairs){
    const x=luminance(a),y=luminance(b);
    const ratio=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);
    assert(ratio>=4.5, key+' contrast '+ratio);
  }
};
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-background-networking']});
  console.log('Browser',browser.version());
  const failures=[];
  try {
    for (const [lang,home,hub,invoice,ledger] of locales) for(const width of [390,1366,320,1280]){
      const height=width===390?844:width===320?680:900;
      const label=lang+'-'+width;
      const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
      page.setDefaultTimeout(5500);
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(origin+'/'))errors.push(r.url().slice(origin.length))});
      await serveLocal(page,origin);
      const shot=async name=>{
        if(lang==='de' && [390,1366].includes(width) && ['home','hub','invoice','dolibarr-card','dolibarr-detail','dolibarr-api','dolibarr-catalogue'].includes(name)){
          await page.evaluate(()=>document.fonts.ready);
          if(fontCache)assert(await page.evaluate(()=>document.fonts.check('700 28px "IBM Plex Sans"','Hugo Martin')), 'IBM Plex Sans');
          await page.locator('img:visible').evaluateAll(images=>Promise.all(images.filter(image=>
            image.getBoundingClientRect().top < innerHeight && image.getBoundingClientRect().bottom > 0
          ).map(image=>image.decode())));
          await page.screenshot({path:path.join(out,label+'-'+name+'.png')});
        }
      };
      const openContact=async (name,button=page.locator('.hero-actions button'))=>{
        await button.press('Enter');
        const dialog=page.getByRole('dialog');
        await dialog.waitFor();
        await dialog.locator('form').waitFor({state:'visible'});
        if(name.includes('repair-contact')) {
          assert.equal(await dialog.getByRole('heading').innerText(),
            lang==='de'?'Wo tritt der Fehler im Workflow auf?':'Where does the workflow fail?');
        }
        if(['case-contact','hub-contact','pilot-contact'].includes(name)) {
          assert.equal(await dialog.getByRole('heading').innerText(),
            lang==='de'?'Wo hakt die Rechnungsprüfung?':'Where does invoice review get stuck?');
        }
        await shot(name);
        if(name==='case-contact') {
          // Native field validity only. Do not invoke submit or send any data.
          const required=dialog.locator('input[required]').first();
          assert(await required.evaluate(field=>field.validity.valueMissing));
          await required.fill('Test');
          assert(await required.evaluate(field=>field.validity.valid));
          await required.clear();
        }
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'hidden'});
        await page.waitForFunction(el=>el===document.activeElement,await button.elementHandle());
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        assert(await button.evaluate(el=>el===document.activeElement),'Closing the dialog must restore the invoking control');
      };
      const inspectOriginal=async (link,name)=>{
        const opener=await link.elementHandle();
        const src=await link.getAttribute('href');
        await link.press('Enter');
        const dialog=page.locator('dialog.original-view[open]');
        await dialog.waitFor();
        const img=dialog.locator('img');
        await img.evaluate(i=>i.decode());
        assert.equal(await img.getAttribute('src'),src);
        assert.equal(await dialog.locator('a').getAttribute('href'),src);
        const sizes=await img.evaluate(i=>[i.naturalWidth,i.naturalHeight,i.clientWidth,i.clientHeight]);
        assert.deepEqual(sizes.slice(0,2),sizes.slice(2),'1:1 '+src);
        const scroll=dialog.locator('.original-scroll');
        await visibleFocus(scroll);
        if(name)await shot(name);
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'hidden'});
        await page.waitForFunction(el=>el===document.activeElement,opener);
      };
      try {
        await page.goto(origin+home);
        await page.locator('.service-links').waitFor();
        await shot('home');
        const portrait=await page.locator('.hero-portrait img').boundingBox();
        if(width<=390) assert.equal(portrait,null);
        else assert(Math.abs(portrait.width-portrait.height)<1,'Portrait aspect ratio');
        assert((await page.locator('h1').evaluate(h=>h.clientHeight/parseFloat(getComputedStyle(h).lineHeight)))<=(width<=390?3.1:2.1),'H1 length');
        await layout(page);
        const bounds=await page.locator('.service-links a').evaluateAll(els=>els.map(el=>{
          const b=el.getBoundingClientRect();return [Math.round(b.bottom),Math.round(b.height)];
        }));
        assert.equal(bounds.length,4);
        console.log(label,'service bottom/height',JSON.stringify(bounds));
        assert(bounds.every(([_,h])=>h>=44));
        assert(bounds.slice(0,width===320?2:4).every(([bottom])=>bottom<=height));
        const box=await page.locator('.hero-actions button').boundingBox();
        assert(box.height>=44 && box.y+box.height<=height);
        assert.equal(await page.locator('#examples .case-cover').count(),3);
        await checkContrast(page);
        const band=page.locator('.platform-band');
        assert.equal(await band.locator('a').count(),7);
        assert.match(await band.locator('.channel-options').innerText(),/WhatsApp, Slack.*(In Vorbereitung|In preparation).*WISO MeinBüro/s);
        assert.equal(await band.locator('.channel-options a').count(),0);
        assert(!/HubSpot/.test(await band.innerText()));
        assert((await page.locator('.hero-lead').evaluate(p=>p.clientHeight/parseFloat(getComputedStyle(p).lineHeight)))<=(width===320?5.1:width===390?4.1:3.1),'Intro length');
        assert.equal(await band.locator('nav > span').innerText(),lang==='de'?'Getestete Beispiele':'Tested examples');
        for (const link of await band.locator('a').all()) {
          const href=await link.getAttribute('href');
          assert(href && !/datev|wiso|lexware/.test(href));
          const target=new URL(href,origin);
          assert(fs.existsSync(path.join(dir,target.pathname,'index.html')));
        }
        const shortcuts=await page.locator('.platform-band a').evaluateAll(els=>
          els.map(el=>{
            const b=el.getBoundingClientRect();
            return [el.innerText.trim(),Math.round(b.width),Math.round(b.height),Math.round(b.bottom)];
          }));
        assert.deepEqual(shortcuts.map(([text])=>text),['n8n','Mistral Studio','Power Automate','sevdesk','Fava / Beancount','Telegram','Dolibarr']);
        assert(shortcuts.every(([,w,h,bottom])=>w>=44 && h>=44 && (width===320||bottom<=height)));
        console.log(label,'tool width/height/bottom',JSON.stringify(shortcuts));
        if(width<=390) {
          await band.evaluate(b=>b.scrollIntoView({block:'center'}));
          await shot('platforms');
          await page.evaluate(()=>window.scrollTo(0,0));
        }
        if(width<=1080){
          const toggle=page.locator('.nav-toggle');
          await toggle.press('Enter');
          await page.waitForSelector('.nav-toggle[aria-expanded="true"]');
          assert.equal(await page.locator('.nav-links a:visible').count(),4);
          assert.equal(await page.locator('.nav-links a').nth(2).getAttribute('href'),hub);
          await shot('menu');
          await page.keyboard.press('Escape');
          await page.waitForSelector('.nav-toggle[aria-expanded="false"]');
          await visibleFocus(toggle);
        }
        await openContact('contact');
        const offers=page.locator('.offers button');
        assert.equal(await offers.count(),2);
        await page.locator('.offers').evaluate(n=>n.scrollIntoView({block:'center'}));
        await shot('offers');
        await openContact('pilot-contact',offers.first());
        await openContact('offer-repair-contact',offers.last());
        await textZoom(page);
        // Start each task on the home page and use the visible actions.
        const de=lang==='de';
        await page.getByRole('link',{name:de?'n8n reparieren':'Repair n8n',exact:true}).press('Enter');
        await page.waitForURL(origin+(de?'/n8n-beratung-stuttgart/':'/en/process-automation/#n8n-repair-test'));
        const repair=page.locator(de?'.hero-actions':'#n8n-repair-test')
          .getByRole('button',{name:de?'Fehler beschreiben':'Describe the error'});
        await repair.waitFor();
        if(!de)await page.locator('#n8n-repair-test').scrollIntoViewIfNeeded();
        await shot('repair');
        await openContact('repair-contact',repair);
        await page.goto(origin+home);
        await page.locator('.service-links').getByRole('link',{name:de?'Prüfpilot Buchhaltung':'Accounting pilot',exact:true}).press('Enter');
        await page.waitForURL(origin+hub);
        await page.locator('#pruefung .case-cover').first().waitFor();
        await page.evaluate(()=>window.scrollTo(0,0));
        const preview=page.locator('#pruefung .case-preview').first();
        await preview.evaluate(i=>i.decode());
        assert.equal(await page.locator('.platform-picker,.preview-crop,.journal-pair').count(),0);
        const visible=await page.locator('#invoice-review .case-window').boundingBox();
        const result=page.locator('#invoice-review .case-result');
        assert.match(await result.innerText(),/610\s€.*595\s€.*\+15\s€.*(nicht gebucht|not posted)/);
        assert((await result.boundingBox()).y < visible.y);
        assert(visible.y>=0 && visible.y+visible.height<=height,'First original visible without scrolling');
        await shot('hub');
        await page.locator('.more-cases summary').press('Enter');
        const originals=[
          ['n8n-invoice-review.webp',/610.*595.*15/],
          ['fava-journal.png',/124[,.]35/],
          ['mistral-studio-invoice.webp',/INV-2026-0142/],
          ['power-automate/reconciliation-part-01.png',/simuliert|simulated/],
          ['sevdesk-entwurf.jpg',/23456.*68[,.]76/],
          ['n8n-xrechnung.webp',/UBL/],
        ];
        for(const [i,[src,caption]] of originals.entries()) {
          const article=page.locator('#pruefung .item-card').nth(i);
          const image=article.locator('.case-preview');
          await article.locator('.case-window').scrollIntoViewIfNeeded();
          await image.evaluate(i=>i.decode());
          assert.equal(await image.getAttribute('src'),'/workflow-evidence/'+src);
          assert.equal(await image.evaluate(i=>getComputedStyle(i).objectFit),'contain');
          if ([0,1,2,4].includes(i)) {
            assert(await image.evaluate(img=>{
              const source=img.getBoundingClientRect(), frame=img.parentElement.getBoundingClientRect();
              return getComputedStyle(img.parentElement).overflow==='hidden'
                && source.left<=frame.left && source.top<=frame.top
                && source.right>=frame.right-1 && source.bottom>=frame.bottom-1
                && Math.abs(source.width/source.height-img.naturalWidth/img.naturalHeight)<.01;
            }),src);
          }
          assert.match(await article.innerText(),caption);
          const opener=article.locator('a[href="/workflow-evidence/'+src+'"]');
          await inspectOriginal(opener,null);
        }
        await page.locator('.more-cases summary').press('Space');
        await page.evaluate(()=>window.scrollTo(0,0));
        await layout(page);
        await checkContrast(page);
        assert.equal(await page.locator('.nav-links .is-active').getAttribute('href'),hub);
        assert.equal(await page.locator('#pruefung .case-cover:visible').count(),3);
        const more=page.locator('.more-cases summary');
        await more.press('Enter');
        await visibleFocus(more);
        assert.equal(await page.locator('#pruefung .case-cover:visible').count(),6);
        await page.keyboard.press('Tab');
        await visibleFocus(page.locator('.more-cases a').first());
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Space');
        assert.equal(await page.locator('#pruefung .case-cover:visible').count(),3);
        await more.press('Enter');
        await textZoom(page);
        await more.press('Space');
        if (width>=1280 && lang==='de') {
          await page.locator('#pruefung').evaluate(n=>n.scrollIntoView());
          await shot('cases');
        }
        await openContact('hub-contact');
        const proof=page.locator('.hero-actions').getByRole('link',{name:de?/^15 € Abweichung ansehen/:/^See the 15 € discrepancy/});
        assert.equal(await proof.getAttribute('href'),await page.locator('#invoice-review .case-cover').getAttribute('href'));
        await proof.press('Enter');
        await page.waitForURL(origin+invoice);
        const lead=page.locator('.hero-lead');
        assert.match(await lead.innerText(),/F-04.*610\s€.*595\s€.*15\s€.*(nichts gebucht|No entry was posted)/);
        const boxLead=await lead.boundingBox();
        assert(boxLead.y>=0 && boxLead.y+boxLead.height<=height);
        assert(await lead.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=16));
        const original=page.locator('.flow-intro .btn');
        await page.locator('.flow-parts details[open] img').evaluate(img=>img.decode());
        await shot('invoice');
        await inspectOriginal(original,null);
        assert.equal(await page.locator('.output-detail, .preview-crop').count(),0);
        const detail=page.locator('.section-evidence a[href$="/review-fields.webp"]');
        await inspectOriginal(detail,null);
        await layout(page);
        await textZoom(page);
        assert.equal(await original.getAttribute('href'),'/workflow-evidence/n8n-invoice-review.webp');
        const draft=page.locator('.section-evidence a[href$="/review-draft.webp"]');
        await draft.scrollIntoViewIfNeeded();
        await draft.locator('img').evaluate(img=>img.decode());
        await shot('output');
        await inspectOriginal(draft,'draft-original');
        // Moving on immediately after close must not refocus the previous image.
        await draft.press('Enter');
        const nextButton=page.locator('.final-cta-action button');
        const retained=await page.locator('dialog.original-view[open]').evaluate(async (viewer,button)=>{
          const closed=new Promise(resolve=>viewer.addEventListener('close',resolve,{once:true}));
          viewer.close();
          button.focus();
          await closed;
          return document.activeElement===button;
        },await nextButton.elementHandle());
        assert(retained,'Queued viewer close stole keyboard focus');
        await openContact('case-contact',nextButton);
        await page.goto(origin+home);
        const orderCard=page.locator('#dolibarr-order .case-cover');
        assert.match(await orderCard.innerText(),/170[,.]00 €.*(Entwurf|draft)/s);
        await orderCard.locator('.case-preview').evaluate(img=>img.decode());
        await page.locator('#dolibarr-order').evaluate(n=>n.scrollIntoView({block:'center'}));
        await shot('dolibarr-card');
        await inspectOriginal(page.locator('#dolibarr-order .capture-link'),null);
        await orderCard.press('Enter');
        await page.waitForURL(origin+(de?'/faelle/dolibarr/kundenauftrag/':'/en/cases/dolibarr/customer-order/'));
        assert.match(await page.locator('#result').innerText(),/ID 1/);
        assert.match(await page.locator('#result').innerText(),/170|0 Aufträge|0 orders/);
        assert.match(await page.locator('#screenshots').innerText(),/noch nicht geprüft|has not yet been tested/);
        const dolibarrOriginal=page.locator('.workflow-overview .workflow-original[href="/workflow-evidence/dolibarr-order.png"]');
        assert.equal(await dolibarrOriginal.count(),1);
        await dolibarrOriginal.locator('img').evaluate(img=>img.decode());
        await shot('dolibarr-detail');
        await inspectOriginal(dolibarrOriginal,null);
        const orderAPI=page.locator('.section-evidence a[href$="dolibarr-order-api.png"]');
        await orderAPI.scrollIntoViewIfNeeded();
        await orderAPI.locator('img').evaluate(img=>img.decode());
        await inspectOriginal(orderAPI,'dolibarr-api');
        await layout(page);
        await textZoom(page);
        await page.goto(origin+(de?'/faelle/':'/en/cases/')+'#dolibarr');
        await page.locator('#dolibarr-order .case-preview').evaluate(img=>img.decode());
        await page.locator('#dolibarr').evaluate(n=>n.scrollIntoView({block:'start'}));
        if(width>=1280) assert((await page.locator('#dolibarr-order').boundingBox()).width<=450);
        await shot('dolibarr-catalogue');
        await inspectOriginal(page.locator('#dolibarr-order .capture-link'),null);
        await layout(page);
        await page.goto(origin+home);
        await page.locator('.platform-band').getByRole('link',{name:/Mistral Studio/}).press('Enter');
        await page.waitForURL(origin+(de?'/faelle/mistral/lieferschein-ocr/':'/en/cases/mistral/delivery-note-ocr/')+'#invoice-ocr');
        const studio=page.locator('#invoice-ocr');
        assert.match(await studio.innerText(),/INV-2026-0142.*(keine API|No API)/s);
        await studio.locator('img[src$="mistral-studio-invoice.webp"]').evaluate(img=>img.decode());
        await studio.scrollIntoViewIfNeeded();
        await shot('studio');
        await inspectOriginal(studio.locator('.section-evidence a'),null);
        await page.goto(origin+home);
        await page.locator('.platform-band').getByRole('link',{name:/sevdesk/}).press('Enter');
        await page.waitForURL(origin+hub+'#sevdesk');
        const expense=page.locator('#sevdesk .case-cover');
        await expense.locator('.case-preview').evaluate(img=>img.decode());
        assert.match(await page.locator('#sevdesk').innerText(),/23456.*68[,.]76/s);
        await page.locator('#sevdesk').evaluate(n=>n.scrollIntoView({block:'center'}));
        await shot('sevdesk');
        await inspectOriginal(expense,null);
        await page.goto(origin+hub);
        await page.locator('.more-cases summary').press('Enter');
        await page.locator('#power-automate-reconciliation .case-cover').press('Enter');
        await page.locator('.flow-parts details[open]').waitFor();
        assert.equal(await page.locator('.flow-parts details[open] img').getAttribute('src'),'/workflow-evidence/power-automate/reconciliation-part-01.png');
        await page.locator('.flow-parts details[open]').evaluate(n=>n.scrollIntoView());
        await shot('pa-detail');
        await inspectOriginal(page.locator('.flow-parts details[open] a'),null);
        await layout(page);
        await page.goto(origin+hub+'#fava');
        const fava=page.locator('#storno .case-cover');
        await fava.press('Enter');
        await page.waitForURL(origin+ledger);
        await original.locator('img').evaluate(img=>img.decode());
        assert.equal(await original.locator('img').evaluate(img=>img.naturalWidth),1370);
        await shot('fava');
        await inspectOriginal(original,null);
        await layout(page);
        await textZoom(page);
        // Verify direct loads and subsequent changes of the fragment with collapsed results.
        for (const [path,fragments] of [
          [hub,['community','extended','kosit','logger','datev','review-required','umfang']],
          [home,['invoice-mail','delivery-note-ocr','power-automate-reconciliation',de?'fragen':'questions']],
        ]) {
          for(const id of fragments) {
            await page.goto(origin+path+'#'+id);
            const target=page.locator('#'+id);
            await page.waitForFunction(id=>{
              const el=document.getElementById(id);
              if(!el?.closest('details')?.open) return false;
              const box=el.getBoundingClientRect();
              const offset=document.querySelector('app-header header')?.getBoundingClientRect().bottom||70;
              return box.top>=offset-1 && box.top<innerHeight-10;
            },id);
            assert((await target.innerText()).trim().length>5);
            if(id==='community'||id==='invoice-mail') {
              await shot(id==='community'?'notes':'index');
              await textZoom(page);
            }
            const summary=target.locator('xpath=ancestor-or-self::details[1]/summary');
            await summary.press('Space');
            await visibleFocus(summary);
            assert(!(await summary.evaluate(el=>el.parentElement.open)));
          }
        }
        assert.deepEqual(errors,[]);
        console.log('PASS',label,'home, n8n repair, contact/Escape, text 100/200%, focus, contrast, 6 continuous previews + 1:1 originals, two offers, 3+3, F-04 + contact, Studio, reversal, 11 deep links');
      } catch (error) {
        failures.push(label);
        console.error('FAIL',label,page.url().slice(origin.length),error.stack.slice(0,850));
        await shot('failure');
      } finally {await page.close()}
    }
    assert.deepEqual(failures,[]);
    // Read each catalogue entry and decode its real source files. A dimension check
    // cannot establish legibility, so keep task-level screenshots as separate evidence.
    const inventory=new Set();
    for(const [lang,,, ,ledger] of locales) {
      const cases=lang==='de'?'/faelle/':'/en/cases/';
      const page=await browser.newPage({ viewport:{width:390,height:844},reducedMotion:'reduce' });
      await serveLocal(page,origin);
      await page.goto(origin+cases);
      const paths=await page.locator('.case-cover').evaluateAll(links=>links.map(link=>link.pathname));
      assert.equal(new Set(paths).size,18);
      const localSlugs=lang==='de'?['ticket-vorsortieren','wissenssuche','auftragsstatus','ticket-stapel','support-agent','freigabe']:['ticket-triage','knowledge-search','order-tool','batch-review','support-agent','approval-workflow'];
      paths.push(...localSlugs.map(slug=>(lang==='de'?'/faelle/mistral/':'/en/cases/mistral/')+slug+'/'));
      for(const route of [...paths,ledger,lang==='de'?'/faelle/hubspot/freigabeaufgabe/':'/en/cases/hubspot/review-task/']) {
        await page.goto(origin+route);
        const images=await page.locator('.workflow-overview img, .section-evidence img').evaluateAll(async imgs=>
          Promise.all(imgs.map(async img=>{
            img.loading='eager';
            await img.decode();
            return [img.getAttribute('src'),img.naturalWidth,img.naturalHeight,img.getAttribute('width'),
              img.getAttribute('height'),img.closest('a')?.getAttribute('href')];
          })));
        assert(images.length>0,route);
        for(const [src,w,h,attrW,attrH,href] of images) {
          assert.equal(href,src);
          assert.equal(w,+attrW,src);
          assert.equal(h,+attrH,src);
          inventory.add([src,w,h].join(' '));
        }
        await layout(page);
        if(await page.locator('.flow-parts').count()) {
          assert.equal(await page.locator('.flow-map').isVisible(), await page.locator('.node-evidence').count() > 0);
          const hero=page.locator('.flow-parts details[open] img');
          assert(await hero.isVisible(),route);
          assert(await hero.evaluate(i=>Math.abs(i.clientWidth/i.clientHeight-i.naturalWidth/i.naturalHeight)<.015));
        }
      }
      await page.close();
    }
    fs.writeFileSync(path.join(out,'dimensions.txt'),[...inventory].sort().join('\n'));
    console.log('PASS', '52 workflow pages with',inventory.size,'distinct decoded source images');
  } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
