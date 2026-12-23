// Offline browser acceptance test against the actual Angular static output.
// Run with an existing Playwright and CHROME_BIN. Never submit the contact form.
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]||'dist/landing/browser');
const out=path.resolve(process.argv[3]||'qa');
fs.mkdirSync(out,{recursive:true});
const locales=[
  ['de','/','/faelle/buchhaltung/','/faelle/n8n/rechnungsabgleich/','/faelle/buchhaltung/buchung-stornieren/'],
  ['en','/en/','/en/cases/accounting/','/en/cases/n8n/invoice-review/','/en/cases/accounting/reverse-entry/'],
];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jfif':'image/jpeg','.woff2':'font/woff2'};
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
  const pairs=await page.evaluate(()=>['h1','.hero-lead','.hero-actions button','.service-links a','.mcp-project-index a','.more-cases summary','.case-cover-action','.case-cover-summary p'].flatMap(selector=>{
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
      await page.route('**/*',r=>r.request().url().startsWith(origin+'/')&&r.request().method()==='GET'?r.continue():r.abort());
      const shot=async name=>{
        if(lang==='de'||width===390||width===1366){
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
        assert(await dialog.locator('form').isVisible());
        if(name==='repair-contact') {
          assert.equal(await dialog.getByRole('heading').innerText(),
            lang==='de'?'Wo tritt der Fehler im Workflow auf?':'Where does the workflow fail?');
        }
        if(name==='case-contact') {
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
      try {
        await page.goto(origin+home);
        await page.locator('.service-links').waitFor();
        await shot('home');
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
        const shortcuts=await page.locator('.home-services .mcp-project-index a').evaluateAll(els=>
          els.map(el=>{
            const b=el.getBoundingClientRect();
            return [el.innerText,Math.round(b.width),Math.round(b.height),Math.round(b.bottom)];
          }));
        assert.deepEqual(shortcuts.map(([text])=>text),['n8n','Mistral','Power Automate']);
        assert(shortcuts.every(([,w,h,bottom])=>w>=44 && h>=44 && (width===320||bottom<=height)));
        console.log(label,'tool width/height/bottom',JSON.stringify(shortcuts));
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
        await textZoom(page);
        // Start each task on the home page and use the visible actions.
        const de=lang==='de';
        await page.getByRole('link',{name:de?'n8n-Fehler beheben':'Fix n8n errors',exact:true}).press('Enter');
        await page.waitForURL(origin+(de?'/n8n-beratung-stuttgart/':'/en/process-automation/#n8n-repair-test'));
        const repair=page.locator(de?'.hero-actions':'#n8n-repair-test')
          .getByRole('button',{name:de?'Fehler beschreiben':'Describe the error'});
        await repair.waitFor();
        if(!de)await page.locator('#n8n-repair-test').scrollIntoViewIfNeeded();
        await shot('repair');
        await openContact('repair-contact',repair);
        await page.goto(origin+home);
        await page.getByRole('link',{name:de?'Buchhaltung automatisieren':'Accounting automation',exact:true}).first().press('Enter');
        await page.waitForURL(origin+hub);
        await page.locator('#n8n .case-cover').first().waitFor();
        await page.evaluate(()=>window.scrollTo(0,0));
        const preview=page.locator('#pruefung img');
        await preview.evaluate(img=>img.decode());
        assert.equal(await preview.getAttribute('src'),'/workflow-evidence/captures/review-draft.webp');
        assert.deepEqual(await preview.evaluate(img=>[img.naturalWidth,img.naturalHeight]),[716,180]);
        const visible=await preview.boundingBox();
        assert(visible.y>=0 && visible.y+visible.height<=height,'The actual n8n draft must fit in the first viewport');
        console.log(label,'draft x/y/w/h',JSON.stringify(Object.values(visible).map(Math.round)));
        await shot('hub');
        await page.locator('#pruefung a').press('Enter');
        await page.waitForURL(origin+'/workflow-evidence/captures/review-draft.webp');
        await page.goBack();
        await page.waitForURL(origin+hub);
        await layout(page);
        await checkContrast(page);
        assert.equal(await page.locator('.nav-links .is-active').getAttribute('href'),hub);
        assert.equal(await page.locator('#n8n .case-cover:visible').count(),3);
        const more=page.locator('.more-cases summary');
        await more.press('Enter');
        await visibleFocus(more);
        assert.equal(await page.locator('#n8n .case-cover:visible').count(),6);
        await page.keyboard.press('Tab');
        await visibleFocus(page.locator('.more-cases a').first());
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Space');
        assert.equal(await page.locator('#n8n .case-cover:visible').count(),3);
        await more.press('Enter');
        await textZoom(page);
        await more.press('Space');
        if (width>=1280 && lang==='de') {
          await page.locator('#n8n').evaluate(n=>n.scrollIntoView());
          await shot('cases');
        }
        await openContact('hub-contact');
        const proof=page.getByRole('link',{name:de?'15 € Abweichung ansehen':'See the 15 € discrepancy',exact:true});
        assert.equal(await proof.getAttribute('href'),await page.locator('#n8n .case-cover').first().getAttribute('href'));
        await proof.press('Enter');
        await page.waitForURL(origin+invoice);
        const lead=page.locator('.hero-lead');
        assert.match(await lead.innerText(),/F-04.*610 €.*595 €.*15 €.*(vor der Buchung|No entry was posted)/);
        const boxLead=await lead.boundingBox();
        assert(boxLead.y>=0 && boxLead.y+boxLead.height<=height);
        assert(await lead.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=16));
        const original=page.locator('.workflow-original');
        await original.locator('img').evaluate(img=>img.decode());
        await shot('invoice');
        await layout(page);
        await textZoom(page);
        assert.equal(await original.getAttribute('href'),'/workflow-evidence/n8n-invoice-review.webp');
        const draft=page.locator('a[href$="/review-draft.webp"]');
        await draft.scrollIntoViewIfNeeded();
        await draft.locator('img').evaluate(img=>img.decode());
        await shot('output');
        await draft.press('Enter');
        await page.waitForURL(origin+'/workflow-evidence/captures/review-draft.webp');
        await page.goBack();
        await page.waitForURL(origin+invoice);
        await openContact('case-contact',page.locator('.final-cta-action button'));
        await page.goto(origin+home);
        await page.locator('#examples').getByRole('link',{name:de?/OCR-Ausgabe ansehen/:/See the OCR output/}).press('Enter');
        await page.waitForURL(origin+(de?'/faelle/mistral/lieferschein-ocr/':'/en/cases/mistral/delivery-note-ocr/')+'#invoice-ocr');
        const studio=page.locator('#invoice-ocr');
        assert.match(await studio.innerText(),/INV-2026-0142.*(keine API|No API)/s);
        await studio.locator('img[src$="mistral-studio-invoice.webp"]').evaluate(img=>img.decode());
        await studio.scrollIntoViewIfNeeded();
        await shot('studio');
        await page.goto(origin+hub+'#fava');
        const fava=page.locator('#storno .case-cover');
        await fava.press('Enter');
        await page.waitForURL(origin+ledger);
        await original.locator('img').evaluate(img=>img.decode());
        assert.equal(await original.locator('img').evaluate(img=>img.naturalWidth),1370);
        await shot('fava');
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
        console.log('PASS',label,'home, n8n repair, contact/Escape, text 100/200%, focus, contrast, 3+3, F-04 + contact, Studio, reversal, 11 deep links');
      } catch (error) {
        failures.push(label);
        console.error('FAIL',label,page.url().slice(origin.length),error.stack.slice(0,850));
        await shot('failure');
      } finally {await page.close()}
    }
    assert.deepEqual(failures,[]);
  } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
