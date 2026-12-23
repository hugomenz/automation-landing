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
  const pairs=await page.evaluate(()=>['h1','.hero-lead','.hero-actions button','.service-links a','.platform-band strong','.platform-examples a > span','.tool-examples a','.more-cases summary','.platform-picker button','.preview-actions a','.case-cover-action','.case-cover-summary p'].flatMap(selector=>{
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
        await page.waitForFunction(el=>el===document.activeElement,await link.elementHandle());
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
        const band=page.locator('.platform-band');
        assert.equal(await band.locator('a').count(),8);
        for (const link of await band.locator('a').all()) {
          const href=await link.getAttribute('href');
          assert(href && !/datev|wiso|lexware/.test(href));
          const target=new URL(href,origin);
          assert(fs.existsSync(path.join(dir,target.pathname,'index.html')));
        }
        const shortcuts=await page.locator('.platform-examples a').evaluateAll(els=>
          els.map(el=>{
            const b=el.getBoundingClientRect();
            return [el.querySelector('strong').innerText,Math.round(b.width),Math.round(b.height),Math.round(b.bottom)];
          }));
        assert.deepEqual(shortcuts.map(([text])=>text),['n8n Cloud','Mistral Studio','Power Automate','Fava / Beancount','sevdesk']);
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
        const preview=page.locator('#pruefung img').first();
        assert.equal(await page.locator('.journal-pair img').count(),2);
        const journal=await page.locator('.journal-pair img').evaluateAll(images=>images.map(i=>[i.currentSrc,i.getBoundingClientRect().top,getComputedStyle(i).objectPosition]));
        assert.equal(journal[0][0],journal[1][0]);
        assert.equal(journal[0][1],journal[1][1]);
        assert.notEqual(journal[0][2],journal[1][2]);
        await preview.evaluate(img=>img.decode());
        const platforms=page.locator('.platform-picker button');
        assert.equal(await platforms.count(),4);
        assert.equal(await preview.getAttribute('src'),'/workflow-evidence/fava-journal.png');
        const visible=await preview.boundingBox();
        assert(visible.y>=0 && visible.y+visible.height<=height,'Fava amounts must fit in first viewport');
        console.log(label,'first capture x/y/w/h',JSON.stringify(Object.values(visible).map(Math.round)));
        await shot('hub');
        const originals=[
          ['fava-journal.png','ledger',/124[,.]35/],
          ['captures/review-fields.webp','match',/610.*595.*15/],
          ['mistral-studio-invoice.webp','ocr',/INV-2026-0142/],
          ['power-automate/reconciliation-part-03.png','designer',/simuliert|simulated/],
        ];
        for(const [i,[src,kind,caption]] of originals.entries()) {
          const control=platforms.nth(i);
          const rect=await control.boundingBox();
          assert(rect.height>=44 && rect.width>=44 && rect.y+rect.height<=height);
          await control.press('Enter');
          await visibleFocus(control);
          assert.equal(await control.getAttribute('aria-pressed'),'true');
          assert.equal(await page.locator('.platform-picker [aria-pressed=true]').count(),1);
          await preview.evaluate(img=>img.decode());
          assert.equal(await preview.getAttribute('src'),'/workflow-evidence/'+src);
          assert.equal(await preview.evaluate(i=>getComputedStyle(i).objectFit),'none');
          assert.match(await page.locator('#weg').innerText(),caption);
          if(width===390 || width===1366){
            await page.locator('#pruefung').evaluate(n=>n.scrollIntoView({block:'center'}));
            await shot('platform-'+kind);
          }
          await inspectOriginal(page.locator('#pruefung .preview-crop'),width===390 && kind==='ledger'?'ledger-original':null);
          await page.evaluate(()=>window.scrollTo(0,0));
        }
        await platforms.first().press('Enter');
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
        await inspectOriginal(original,null);
        if(width<500) {
          const detail=page.locator('.output-detail .preview-crop');
          await detail.scrollIntoViewIfNeeded();
          await shot('invoice-fields');
          await inspectOriginal(detail,'invoice-original');
        }
        await layout(page);
        await textZoom(page);
        assert.equal(await original.getAttribute('href'),'/workflow-evidence/n8n-invoice-review.webp');
        const draft=page.locator('a[href$="/review-draft.webp"]');
        await draft.scrollIntoViewIfNeeded();
        await draft.locator('img').evaluate(img=>img.decode());
        await shot('output');
        await inspectOriginal(draft,'draft-original');
        await openContact('case-contact',page.locator('.final-cta-action button'));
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
        const expense=page.locator('#sevdesk .section-evidence a');
        await expense.locator('img').evaluate(img=>img.decode());
        assert.match(await page.locator('#sevdesk').innerText(),/23456.*68[,.]76/s);
        await page.locator('#sevdesk').evaluate(n=>n.scrollIntoView({block:'center'}));
        await shot('sevdesk');
        await inspectOriginal(expense,null);
        await page.goto(origin+hub);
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
        console.log('PASS',label,'home, n8n repair, contact/Escape, text 100/200%, focus, contrast, 4 original sources at 1:1, two offers, 3+3, F-04 + contact, Studio, reversal, 11 deep links');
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
      await page.route('**/*',r=>r.request().url().startsWith(origin+'/')&&r.request().method()==='GET'?r.continue():r.abort());
      await page.goto(origin+cases);
      const paths=await page.locator('.case-cover').evaluateAll(links=>links.map(link=>link.pathname));
      assert.equal(new Set(paths).size,24);
      for(const route of [...paths,ledger]) {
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
        if(lang==='de' && (await page.locator('.output-detail:visible').count())) {
          await page.locator('.output-detail').evaluate(n=>n.scrollIntoView({block:'center'}));
          await page.screenshot({path:path.join(out,'detail-'+route.split('/').at(-2)+'.png')});
        }
        if(await page.locator('.flow-parts').count()) {
          assert(!(await page.locator('.flow-map').isVisible()));
          const hero=page.locator('.flow-parts details[open] img');
          assert(await hero.isVisible(),route);
          assert.equal(await hero.evaluate(i=>getComputedStyle(i).objectFit),'none');
        }
      }
      await page.close();
    }
    fs.writeFileSync(path.join(out,'dimensions.txt'),[...inventory].sort().join('\n'));
    console.log('PASS', '50 workflow pages with',inventory.size,'distinct decoded source images');
  } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
