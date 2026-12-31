// Locally served prerender output only. Contact traffic is intercepted before network I/O.
// Run: CHROME_BIN=/path/to/chrome node scripts/browser-audit-v2.cjs dist/landing/browser /tmp/qa [before]
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const {chromium}=require('playwright-core');
const root=path.resolve(process.argv[2]||'dist/landing/browser'),out=path.resolve(process.argv[3]||'qa-audit'),before=process.argv[4]==='before';
// The PR audit visits both builds. Only the pre-migration base uses the old URLs.
const legacyCatalogue=before && !fs.existsSync(path.join(root,'workflows','index.html'));
const workflowPath=slug=>(legacyCatalogue?'/faelle/':'/workflows/')+slug;
const addedArticlePairs=before?0:16;
const addedDatevPairs=before?0:7;
const defaultWidths=[320,360,390,430,768,1024,1366,1440,1920];
const widths=process.env.QA_WIDTHS?[...new Set(process.env.QA_WIDTHS.split(',').map(Number))]:defaultWidths;
assert(widths.every(w=>Number.isSafeInteger(w)&&w>=320&&w<=1920),'invalid viewport width');
const shots=new Set([320,375,390,768,1366,1440]),results=[];
assert(widths.length,'empty viewport matrix')
// SHA-256 of original evidence and lossless n8n lab crops: changing proof bytes requires updating this manifest
// with verified source evidence, never replacing them with a generated UI look-alike.
const originalEvidence={
 'n8n-lab/bundles.png':'2e5bfd8eefd99e3a5fd9cc51e97118d30902fbd6dcd7154c45282bd83d510b72',
 'n8n-lab/bundles-branch.png':'b1354746627be24111dfb6682c7e2352f94517f7be93bd45b260750521643ffa',
 'n8n-lab/bundles-errors.png':'7557d67f6cc84a8b1526b0be05f823cc74c9024abff8d183b5f3804fcf2d7e03',
 'n8n-lab/bundles-input.png':'20b032bf43c273a828f5a4b9c478c66167a963930c4bbccc1af809f97a7e1055',
 'n8n-lab/bundles-output.png':'0d03439dd173771836484faa5f3342998292c888a43fa59c1dffb2251cda204a',
 'n8n-lab/bundles-rule.png':'cfdcaac2ae6dc7ea4f888a9e84c8e0d5ec8c06a71e9a120f7895a2aa9e5974ee',
 'n8n-lab/handover.png':'6bbbc0d6d3cd7f88fde323db161d041c5b9fb98a60a440e8ffdc089398d2e7a1',
 'n8n-lab/handover-branch.png':'5e83195ef4ab886fe46dd20d735650d2581cf4fbf37f693d047fcdb558e52b50',
 'n8n-lab/handover-error.png':'6ac9158548f82049435bb0f42ddba190cc1167410cd495e007bd4766a64ed8e3',
 'n8n-lab/handover-input.png':'379202761cd38a391f15ee8a5abec579bf5ffaf0594e090838f17822e8209cb6',
 'n8n-lab/handover-missing.png':'6d051a01048224c9df91bc8eefeb36b6a0d38aff5823bccd5b4d31dcf474efbd',
 'n8n-lab/handover-open.png':'7596460318584fb64b17b2abdaefb9a3fe917fffc619bef076fae069e71b66a1',
 'n8n-lab/handover-ready.png':'46e763b19f7cd709ee52bc0f2a81dce0e57c53004ef9246460dfc8037ac91092',
 'n8n-lab/handover-rule.png':'d76f7512fe87a0ed692b61b02887a3503c28254a5728cff9b563419f185b5c43',
 'n8n-lab/unloading.png':'4d7e06e710771e1e8ba67659156e6c6d2af5ea0282aff8b8ad1a9f623412508a',
 'n8n-lab/unloading-branch.png':'645e8367d0ad613c74e169e54c16b9548265e8d355a2e08e9de552dd5cbbe297',
 'n8n-lab/unloading-input.png':'ebdde99b88b17c1df3fae115553228945105bf1b58e5c5877961513271ace85a',
 'n8n-lab/unloading-late.png':'364f033965df5209e61c6110253187be2cb2c13be50a8e61306e7bcfb7191721',
 'n8n-lab/unloading-replay.png':'a79f4c968891c985ad237af29f57d5728aa653b0b9f356ecc85053ebf7411020',
 'n8n-lab/unloading-rule.png':'30901aafc40d6072588f77b46c23a033d5c10e7b59717db8f7d95f37ae6fe9db',
 'n8n-invoice-review-nodes.png':'55f13ba0ec10db12b785e67622245f2caebefd80c6e2fb16dc7cecfbceb0fe14',
 'dolibarr-order.png':'eabe6ad89bc0eed74926500d564b9f35017b92e6780acc54ebc7b056ee553402',
 'dolibarr-order-list.png':'ce60adb73b97f1a29e471da8ba4dfd2e1c5e4bfcbc457234a942c665a135f6fd',
 'fava-journal.png':'f28bcd7b52128afa56713fefd21a4387490552f7cbebe91f5992f42e278aa9ee',
 'make/order-canvas.png':'1bce7fb83f2751d9009fad828ea85440765fcbe94711644881541d5b33043292',
 'make/order-nodes-intake.png':'932c1c2931964ad3cdb32b85732ae5e80cfdb57de6adc79cb7a4d1a971e125ad',
 'make/order-readback.png':'cc3986d16709fec01d864d55330efb44b4f832d9f6c5a8d2cc24d72c85af7079',
 'make/order-negative.png':'8ac00b40aaae34951632e358fe5228a53cab0c9fab451325090b4bb0cf15e894',
 'wiso-buchungssaetze.jpg':'73638b0e726f574ac71a88af13ce09963f596ba25cf1b3c4e1a46e180f94e291',
 'sevdesk-entwurf.jpg':'9a855d57ac46941ce759bfa24d54e0d618d1b9aabf6aa81215a29b253795b1b2',
 'mistral-studio-invoice.webp':'eae6d3a6aef90701e1b2f0515837e98a6bdc8e755495a926cbb5bc04886f0ccf',
 'mistral-studio-delivery.webp':'7f127569106e19a5be6e6e902d68da27ce26dcceacd73165cf157e6ca7158950',
 'captures/retry-repeat.webp':'87412166001d88c6f7c6c782fa1b84796983371e84765b00b522e80633977cba',
 'captures/telegram-run51.webp':'3e5f43e9ad235b9c1bc9e9360ea3f55e01e151324ee5fcb29f4a38634dcbc834',
 'captures/journal-delivery.webp':'c06286093739e1e3db98dba9765de22d07f8c7f1d141b38dc7b479a075f8aab4',
 'captures/journal-invoice.webp':'f018f5a83693609f93e13008c6691232a375d9216c629fc0cd4b10851441cf1d',
 'captures/xrechnung-result.webp':'4a9dfeac755ccb037fd5c586e6a27ca83a3830be8a4fd678d5f59328bc8cf52b',
};
// Editorial artwork is not a platform screenshot. Pin originals independently from evidence.
const originalCovers={
 'cover-crm-task.webp':'99e599c8d38dc7f3e7da6ff7a7396c971bd4e35a39d1e79bdcf7a20139d09560',
 'cover-document.webp':'3cf653266ada6ac4ca7e51afde24ef003a2ee69aa1559f3f84ebb5c81324dc7d',
 'cover-duplicate-invoices.webp':'c2dc10f09eaa1f926c87e77079e417f9e54a71ce2debeb16da0eb3fd0cc7fc47',
 'cover-filing.webp':'2c2d1b4bf6048c70093ded363cb29d9c0945094615774c71b533bc07e106970c',
 'cover-invoice-inbox.webp':'9d2f5515d75a1a109d4a8e7f0ec1b45a67044f3b2ee5a08352031db647dedbfd',
 'cover-invoice-reconciliation.webp':'b6833a93bb40c1d65bb722b1ac2f363ac667ee137e73eae761e829de8b766278',
 'cover-order-replay.webp':'519dc97cbe10f6d887be2c5c93bcbf3a895bf2d6f28164a2d7c20838cbf80ef1',
 'cover-receipt-journal.webp':'c7633d3f6b3a0ae498cd0325a1f55cea44b8c4a31dd4a704c1e711319a6c1958',
 'cover-workflow-retry.webp':'0bd3123b7223d71391b2a74e7b9c58f454ca43f29177be8e42b956641763c239',
 'cover-xrechnung.webp':'c2aa28aaa248fd6a8be9ab78b283da1ef945a6ccc102bfc14d0d2d05abdcb4b2',
 'mistral-approval-workflow.webp':'ed0c734dd4df3827b77281bc061d335a15a3ad30b3b90e8befcdca6b538239db',
 'mistral-batch-review.webp':'339d4db179c864c3276c5a58b6e45dde7b655db5e7cf25f1380fa561a70af28a',
 'mistral-delivery-note-ocr.webp':'d8a0fc71784b56e9352f948907a193a2c09d6609f4bcb85edbca38bd2a3e1273',
 'mistral-field-audio.webp':'f71beac6f5de8a656603bb54d150314b210b49d125b15b98593c83a1007a8af8',
 'mistral-knowledge-search.webp':'c7c64ca2b6b9b37fe91cb91f51dd0589e25b3628849dcf06e67fc77983f61527',
 'mistral-order-tool.webp':'3fdbc2b88ca816d883ba91f168dddfede6fb44c550aeca2f4021b2fa4950544c',
 'mistral-support-agent.webp':'8b88c4e7f1e94b85223ea177fb8c184e84a0fdbd69462492982da8dd1395519f',
 'mistral-ticket-triage.webp':'e4b2825e898e3d8cc5d034f4ade7d23d287841ccb4a0f758cea869cc5afe246c',
 'power-automate-attachment-intake.webp':'176ec98fdc58387669ca58b452f58962a4e308ca660062971ff5724de9f8d8a6',
 'power-automate-document-routing.webp':'944e27d1f37550b90e1b3afc8589018b585e6cc2a09c6a83cec954fd2dc43233',
 'power-automate-duplicate-recovery.webp':'8527cf02ab543c36593bd3a41330f6b5eaab946d27702299a65ba29751eddf8c',
 'power-automate-form-intake.webp':'549a45ee3cc41e7d3c2cc292d232931a8256df96725324593080552d2b28604c',
 'power-automate-operations-summary.webp':'11cdf61d0eedc3024d42ad5cad61617508c903c8948be0e1cf82820995529e1e',
 'power-automate-overdue-tasks.webp':'fad2709e095c7ac66325ad59c78e90d56bbed29791b35ae3995e1ebbb523dae4',
 'power-automate-reconciliation.webp':'7cbfb5d0312ffb634f78910545b12b1956fa850f2522cdef1dc45588f016b693',
 'power-automate-review-queue.webp':'b63ff457fd819c706eff14ebf3f0506ce82c158c09288553d140e4aef3624cbf',
};
const bundlePaths=[workflowPath('n8n/sets-je-lager/'),'/en/cases/n8n/bundle-stock-by-location/'];
const routePairs=[
 ...(!before ? [['bundle-stock',...bundlePaths]] : []),
 ['services','/leistungen/','/en/services/'],
 ['catalogue',workflowPath(''),'/en/cases/'],
 ['accounting',workflowPath('buchhaltung/'),'/en/cases/accounting/'],
 ['process','/leistungen/prozessautomatisierung/','/en/process-automation/'],
 ['mistral',workflowPath('mistral/'),'/en/cases/mistral/'],
 ['mcp',workflowPath('mcp/'),'/en/cases/mcp/'],
 ['angular-qa','/leistungen/angular-entwicklung/','/en/angular-development/'],
 ['copilot','/leistungen/github-copilot/','/en/github-copilot/'],
 ['e-invoice',workflowPath('e-rechnung/'),'/en/cases/e-invoicing/'],
 ['invoice-review',workflowPath('n8n/rechnungsabgleich/'),'/en/cases/n8n/invoice-review/'],
 ['dolibarr',workflowPath('dolibarr/kundenauftrag/'),'/en/cases/dolibarr/customer-order/'],
 ...(!before ? [['dolibarr-partial',workflowPath('dolibarr/teillieferung/'),'/en/cases/dolibarr/partial-delivery/']] : []),
 ['journal',workflowPath('n8n/telegram-belegjournal/'),'/en/cases/n8n/telegram-receipt-journal/'],
 ['fava',workflowPath('buchhaltung/buchung-stornieren/'),'/en/cases/accounting/reverse-entry/'],
 ...(!before ? [['lexware',workflowPath('n8n/lexware-zugriff/'),'/en/cases/n8n/lexware-access/']] : []),
 ...(!before ? [['tryton',workflowPath('tryton/auftragsentwurf/'),'/en/cases/tryton/order-draft/']] : []),
 ...(!before ? [['tryton-reversal',workflowPath('tryton/eingangsrechnung-stornieren/'),'/en/cases/tryton/reverse-supplier-invoice/']] : []),
 ['wiso',workflowPath('buchhaltung/wiso-buchungssaetze/'),'/en/cases/accounting/wiso-posting-check/'],
 ['make-order',workflowPath('make/bestellungen-pruefen/'),'/en/cases/make/order-review/'],
 ['make-invoice',workflowPath('make/rechnungsdaten-pruefen/'),'/en/cases/make/invoice-data-review/'],
 ...(!before ? [['werk-17',workflowPath('n8n/werk-17/'),'/en/cases/n8n/werk-17/']] : []),
 ['retry',workflowPath('n8n/retry-reparatur/'),'/en/cases/n8n/retry-repair/'],
 ['power-automate',workflowPath('power-automate/formular-anfragen/'),'/en/cases/power-automate/form-intake/'],
 ['about','/ueber-hugo-martin/','/en/about/'],
 ['contact','/kontakt/','/en/contact/'],
];
const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',woff2:'font/woff2',txt:'text/plain'};
fs.mkdirSync(out,{recursive:true});
if(!before) for(const [name,expected] of Object.entries(originalEvidence)){
 const data=fs.readFileSync(path.join(root,'workflow-evidence',name));
 assert.equal(createHash('sha256').update(data).digest('hex'),expected,'original evidence changed: '+name);
}
if(!before) for(const [name,expected] of Object.entries(originalCovers)){
 const data=fs.readFileSync(path.join(root,'case-evidence',name));
 assert.equal(createHash('sha256').update(data).digest('hex'),expected,'original editorial cover changed: '+name);
}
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
 if (!before) await require('./browser-site-motion.cjs')(browser,origin,out);
 for (const de of [true,false].filter(de=>!process.env.QA_LANGS||process.env.QA_LANGS.split(',').includes(de?'de':'en'))) for(const width of widths) {
  const lang=de?'de':'en',home=de?'/':'/en/',height=width<440?(width===320?720:844):width<1000?1024:900;
  const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',serviceWorkers:'block'});const page=await ctx.newPage();page.setDefaultTimeout(7500);
  const errors=[];const intercepted=[];const localFontRequests=new Set(),localFontResponses=new Set(),externalFontRequests=new Set();let respond;
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('response',response=>{const url=new URL(response.url());if(url.origin===origin&&url.pathname.startsWith('/fonts/ibm-plex/')&&response.status()===200&&url.pathname.endsWith('.woff2'))localFontResponses.add(url.pathname);});
  await ctx.route('**/*',async r=>{
    const req=r.request(),url=new URL(req.url());
    if(url.origin!==origin&&(req.resourceType()==='font'||['fonts.googleapis.com','fonts.gstatic.com'].includes(url.hostname)))externalFontRequests.add(url.origin+url.pathname);
    if(req.method()==='POST' && url.hostname==='hook.eu1.make.com'){
      const payload=req.postDataJSON();intercepted.push(payload);
      if(!respond) return r.abort();
      return respond(r);
    }
    if(req.method()==='GET' && req.resourceType()==='font' && url.origin===origin && url.pathname.startsWith('/fonts/ibm-plex/'))localFontRequests.add(url.pathname);
    if(before && req.method()==='GET' && url.origin==='https://fonts.googleapis.com' && url.pathname==='/css2' && process.env.FONT_CACHE){
      const families=url.searchParams.getAll('family');
      if(families.length===2 && families.every(f=>/^IBM Plex (?:Sans|Mono):wght@[0-9;]+$/.test(f))){
        const f=path.join(process.env.FONT_CACHE,'legacy-ibm-plex.css');
        if(fs.existsSync(f))return r.fulfill({path:f,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'text/css'}});
      }
    }
    if(before && req.method()==='GET' && url.hostname==='fonts.gstatic.com' && process.env.FONT_CACHE){
      const f=path.join(process.env.FONT_CACHE,path.basename(url.pathname));
      if(fs.existsSync(f))return r.fulfill({path:f,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'font/woff2'}});
    }
    if(req.method()!=='GET'||url.origin!==origin)return r.abort();
    return r.continue();
  });
  const result={lang,width,mode:before?'before':'after'};
  const open=async (p,waitUntil='networkidle')=>{
    const response=await page.goto(origin+p,{waitUntil});
    if(response)assert.equal(response.status(),200,'expected local route: '+p);
  };
  const contactPath=de?'/kontakt/':'/en/contact/', catalogue=de?workflowPath(''):'/en/cases/';
  const invoiceDetail=de?workflowPath('n8n/rechnungsabgleich/'):'/en/cases/n8n/invoice-review/';
  const services=de?'/leistungen/':'/en/services/', counterpart=de?'/en/':'/';
  const menu=page.locator('app-header .nav-toggle');
  const nav=page.locator('app-header #primary-nav');
  const contactTrigger=pg=>pg.locator('.final-cta button:visible').first();
  const proofLink=(pg,id)=>pg.locator('#examples #'+id+' a[href]');
  const openInvoiceFromCatalogue=async pg=>{
    await pg.goto(origin+catalogue,{waitUntil:'networkidle'});
    await pg.locator('.task-toggle').click();
    await pg.locator('select.catalogue-filter').selectOption('accounting');
    const link=pg.locator('.stitch-catalogue a[href="'+invoiceDetail+'"]:visible');
    await link.waitFor({state:'visible'});await link.click();await pg.waitForURL(origin+invoiceDetail);
  };
  const deepView=width===390||width===1366;
  const checkImages=async scope=>{
    for(const img of await scope.locator('img:visible').all()){
      const src=await img.getAttribute('src');
      assert(src && src.startsWith('/'),'image must use a local source: '+src);
      assert.notEqual(await img.getAttribute('alt'),null,'image alt missing: '+src);
      assert(Number(await img.getAttribute('width'))>0 && Number(await img.getAttribute('height'))>0,'intrinsic image dimensions missing: '+src);
      await img.scrollIntoViewIfNeeded();
      assert(await img.evaluate(async e=>{await e.decode();return e.naturalWidth>0&&e.naturalHeight>0;}),'image did not decode: '+src);
    }
  };
  const checkLayout=async label=>{
    assert.equal(await page.locator('main').count(),1,label+' main');
    assert.equal(await page.locator('main h1').count(),1,label+' H1');
    assert.equal(await page.locator('html').getAttribute('lang'),lang,label+' html lang');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,label+' horizontal overflow');
    assert.equal(await page.locator('app-header .header-sections, app-header .home-section-list, app-section-index:visible').count(),0,label+' unexpected scroll-index');
    const coverContrast=await page.locator('.brand-cover h3:visible,.brand-cover h3 span:visible,.brand-cover .brand-platform:visible').evaluateAll(elements=>{
      const luminance=css=>{const values=css.match(/[\d.]+/g).slice(0,3).map(v=>{const x=Number(v)/255;return x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4;});return 0.2126*values[0]+0.7152*values[1]+0.0722*values[2];};
      return elements.map(e=>{const fg=luminance(getComputedStyle(e).color),bg=luminance(getComputedStyle(e.closest('.brand-cover')).backgroundColor);return {text:e.textContent.trim(),ratio:(Math.max(fg,bg)+0.05)/(Math.min(fg,bg)+0.05)};});
    });
    for(const text of coverContrast)assert(text.ratio>=4.5,label+' editorial cover contrast '+text.ratio.toFixed(2)+' : '+text.text);
  };
  const shot=async label=>{if(shots.has(width))await page.screenshot({path:path.join(out,lang+'-'+width+'-'+label+'.png'),animations:'disabled'});};
  try{
   await open(home);
   await page.evaluate(()=>document.fonts.ready);
   result.plexLoaded=await page.evaluate(()=>Array.from(document.fonts).some(f=>f.family.includes('Plex Sans')&&f.status==='loaded'));
   if(!before||process.env.FONT_CACHE)assert(result.plexLoaded,'real IBM Plex Sans must load');
   if(!before){
     assert(localFontRequests.size>0 && localFontResponses.size>0,'IBM Plex must load from the proposed site itself with HTTP 200');
     // FontFaceSet alone can pass while fallback glyphs render. Ask Chromium for the actual H1 glyph provider.
     const cdp=await ctx.newCDPSession(page);
     await cdp.send('DOM.enable');await cdp.send('CSS.enable');
     const {root:documentRoot}=await cdp.send('DOM.getDocument');
     const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:documentRoot.nodeId,selector:'main h1'});
     const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
     result.h1RenderedFonts=fonts;
     assert(fonts.length>0&&fonts.every(f=>f.isCustomFont&&/IBM Plex Sans/i.test(f.familyName)&&f.glyphCount>0),'H1 must render genuine IBM Plex Sans glyphs, not an installed fallback: '+JSON.stringify(fonts));
     await cdp.detach();
     assert.equal(externalFontRequests.size,0,'candidate must not request external font resources');
   }
   if(!before){
    const actions=page.locator('.stitch-home-hero .hero-actions');
    const workflows=actions.getByRole('link',{name:de?'Workflows ansehen':'View workflows',exact:true});
    assert.equal(await workflows.getAttribute('href'),catalogue);
    assert.equal(await page.locator('main a[href="'+catalogue+'"]').count(),1,'one direct catalogue link in the home content');
    assert.equal(await page.evaluate(()=>window.scrollY),0);
    for(const action of [workflows,actions.getByRole('button')]){
      const box=await action.boundingBox();
      assert(box&&box.height>=44&&box.y>=0&&box.y+box.height<=height,'both home actions fit the first viewport');
    }
   }
   result.controls=(await page.evaluate(visibleControls)).length;
   result.overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   await shot('home');await page.locator('#examples').evaluate(el=>el.scrollIntoView({block:'start'}));await shot('examples');
   if(!before){
    assert(result.controls<=(width<=760?13:16),'control budget: '+result.controls);
    await checkLayout('home');
    // Do not accept a broken compound word just because the page technically fits.
    result.h1FirstWordRects=await page.locator('.stitch-home .hero-copy h1').evaluate(e=>{
      const node=e.firstChild;const length=node.textContent.trim().split(/\s+/)[0].length;
      const range=document.createRange();range.setStart(node,0);range.setEnd(node,length);return range.getClientRects().length;
    });
    assert.equal(result.h1FirstWordRects,1,'first word must not be split by responsive heading width');
    assert.doesNotMatch(await page.locator('.page-hero').innerText(),/Stuttgart.{0,12}remote/i);
    assert.equal(await page.locator('.home-technologies').count(),0,'no duplicate technology strip in the hero');
    assert.equal(await page.locator('#examples .proof-intro').count(),0,'no design/test-data housekeeping subtitle');
    const areas = de ? ['Prozessautomatisierung','Anwendungen','QA & Testautomatisierung']
      : ['Process automation','Applications','QA & test automation'];
    assert.equal(await page.locator('.service-links li').count(),areas.length);
    assert.deepEqual(await page.locator('.service-links li strong').allTextContents(),areas);
    assert.equal(await page.locator('.service-links a,.service-links button').count(),0,'static capability list');
    assert.equal(await page.locator('.services-overview-link').getAttribute('href'),services);
    assert.equal(await page.locator('#examples .stitch-evidence-card').count(),3);
    const cards=page.locator('#examples .stitch-evidence-card');
    for(const card of await cards.all()){
      assert.equal(await card.locator('a[href]').count(),1,'one navigation link per proof');
      assert.equal(await card.locator('button.capture-trigger').count(),1,'one image button in the disclosure');
      assert.equal(await card.locator('.proof-result').count(),1,'result before proof');
    }
    assert.deepEqual(await cards.evaluateAll(els=>els.map(e=>e.id)),['dolibarr-order','e-invoice-home','journal-delivery-home'],'ordered diverse featured cases');
    const coverImages=cards.locator('img[src^="/case-evidence/cover-"]');
    assert.deepEqual(await coverImages.evaluateAll(imgs=>imgs.map(e=>e.getAttribute('src'))),[
      '/case-evidence/cover-order-replay.webp','/case-evidence/cover-xrechnung.webp','/case-evidence/cover-receipt-journal.webp'
    ],'original editorial covers, in case order');
    await checkImages(page.locator('#examples'));
    for(const cover of await coverImages.all())assert.equal(await cover.getAttribute('alt'),'','decorative cover must not read as actual evidence');
    assert.deepEqual(await coverImages.evaluateAll(imgs=>imgs.map(e=>[e.naturalWidth,e.naturalHeight])),[[540,720],[540,720],[540,720]],'original artwork dimensions');
    assert.doesNotMatch(await page.locator('#examples').innerText(),/\+15\s*[\u20ac]/,'removed invoice discrepancy from homepage');
    const proofImages=cards.locator('.proof-picture img');
    assert.deepEqual(await proofImages.evaluateAll(imgs=>imgs.map(e=>e.getAttribute('src'))),[
      '/workflow-evidence/dolibarr-order.png','/workflow-evidence/captures/xrechnung-result.webp',
      '/workflow-evidence/captures/journal-delivery.webp'
    ],'authentic home proof assets');
    for(const card of await cards.all()){
      const disclosure=card.locator('details.home-proof-disclosure'),summary=disclosure.locator('summary');
      assert.equal(await disclosure.count(),1,'separate native evidence disclosure');
      assert.equal(await disclosure.evaluate(e=>e.open),false,'editorial card defaults compact');
      assert(!await card.locator('.proof-picture').isVisible(),'original hidden until evidence is requested');
      await summary.focus();await summary.press('Enter');
      await disclosure.evaluate(e=>new Promise((resolve,reject)=>{if(e.open)return resolve();e.addEventListener('toggle',()=>resolve(),{once:true});setTimeout(()=>reject(new Error('proof did not open')),1500);}));
      assert(await card.locator('.proof-picture').isVisible(),'actual evidence opens by keyboard');
      await checkImages(card);
      if(width<=760){
        const resultBox=await card.locator('.proof-result').boundingBox(), pictureBox=await card.locator('.proof-picture').boundingBox();
        assert(resultBox.y < pictureBox.y,'mobile proof result must appear before the screenshot');
      }
      if(shots.has(width)){await card.scrollIntoViewIfNeeded();await card.screenshot({path:path.join(out,lang+'-'+width+'-proof-'+await card.getAttribute('id')+'.png'),animations:'disabled'});}
      await summary.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),false,'proof closes with keyboard');
    }
    assert.deepEqual(await proofImages.evaluateAll(imgs=>imgs.map(e=>[e.naturalWidth,e.naturalHeight])),[[1290,691],[403,343],[336,310]],'authentic proof intrinsic dimensions');

    const dolibarr=page.locator('#examples #dolibarr-order');
    if(shots.has(width)){await dolibarr.scrollIntoViewIfNeeded();await dolibarr.screenshot({path:path.join(out,lang+'-'+width+'-order.png'),animations:'disabled'});}
    const band=page.locator('.platform-band');
    assert.equal(await band.count(),1,'one platform evidence band');
    assert.equal(await band.locator('a').count(),0,'no duplicate destinations');
    const galleryBox=await page.locator('#examples').boundingBox(), bandBox=await band.boundingBox();
    assert(bandBox.y<galleryBox.y,'show platforms before examples on all viewports');
    if(width>=375)assert(bandBox.height<=90 && bandBox.y+bandBox.height+await page.evaluate(()=>scrollY)<=height+1,'compact first screen strip');

    const rail=band.locator('#platforms');
    const names=await rail.locator('li').evaluateAll(items=>items.map(li=>li.textContent.trim()));
    assert.equal(names.length,19);
    assert.deepEqual(names.slice(-5),['DATEV','WhatsApp','Google Drive','Slack','Playwright']);
    assert.equal(await rail.evaluate(el=>getComputedStyle(el).scrollbarWidth),'none','scrollbar must stay hidden');
    assert.equal(new Set(names).size,names.length,'one item per name, including during the entrance');
    assert.deepEqual(names.slice(0,4),['n8n','Make','Telegram','Dolibarr']);
    assert.equal(await rail.locator('small, br, li > :not(img, span)').count(),0,'no status row');
    assert.equal(await rail.evaluate(el=>el.getAnimations({subtree:true}).length),0,'reduced motion is static on load');
    assert.equal(await rail.evaluate(el=>el.classList.contains('moving')),false,'reduced motion disables auto-scroll');
    assert.equal(await band.locator('button, [role="button"], .motion').count(),0,'no player or decorative controls');
    assert.equal(await band.locator('[tabindex="0"]').count(),1,'one keyboard stop');
    await checkImages(band);
    assert.deepEqual(await rail.locator('img').evaluateAll(images=>images.map(img=>[
      img.closest('li').textContent.trim(),img.getAttribute('alt')
    ])),names.map(name=>[name,'']));
    await rail.press('Home');
    const view=await rail.evaluate(el=>{
      const rect=el.getBoundingClientRect();
      const visible=[...el.children].filter(item=>{
        const b=item.getBoundingClientRect();
        return b.left>=rect.left-1 && b.right<=rect.right+1;
      });
      const lockup=el.querySelector('.wordmark').getBoundingClientRect();
      const rem=parseFloat(getComputedStyle(document.documentElement).fontSize);
      return {
        full:visible.length,
        marks:visible.filter(item=>item.querySelector('img')).length,
        proportional:Math.abs(lockup.width-5*rem)<1 && Math.abs(lockup.height-rem)<1,
        peek:[...el.children].some(item=>{
          const b=item.getBoundingClientRect();
          return b.left<rect.right-12 && b.right>rect.right+2;
        }),
        focused:document.activeElement===el,
        motion:el.getAnimations({subtree:true}).length,
      };
    });
    assert(view.focused && !view.motion,'static list focused');
    assert(view.proportional,'n8n lockup follows root text size at 5:1');
    if(width===375 || width===390)assert(view.full>=3 && view.marks>=3 && view.peek,'three complete marks plus a hint of the next');
    if(width===1440)assert(view.full>=8 && view.marks>=5 && view.peek,'at least five marks and eight names on desktop');
    await rail.press('ArrowRight');
    await page.waitForFunction(()=>document.querySelector('#platforms').scrollLeft>0);
    await rail.press('ArrowLeft');
    await page.waitForFunction(()=>document.querySelector('#platforms').scrollLeft===0);
    await rail.press('End');
    assert(await rail.evaluate(el=>Math.abs(el.scrollLeft+el.clientWidth-el.scrollWidth)<=1),'last name reachable');
    await rail.press('Home');
    await band.scrollIntoViewIfNeeded();await shot('platforms');
    if(width===390 || width===1440){
      await page.emulateMedia({reducedMotion:'no-preference'});
      await open(home);
      const position=()=>rail.locator('li').first().evaluate(el=>el.getBoundingClientRect().left);
      await rail.scrollIntoViewIfNeeded();
      const start=await rail.evaluate(el=>el.scrollLeft);
      await page.waitForFunction(x=>document.querySelector('#platforms').scrollLeft>x+5,start);
      assert.equal(await rail.locator('li').count(),names.length);
      await rail.focus();
      const stopped=await position();
      await page.waitForTimeout(350);
      assert(Math.abs(await position()-stopped)<1,'focus must permanently stop motion');
      if(width===390){
        await open(home);
        await rail.scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>document.querySelector('#platforms').scrollLeft>5);
        await rail.click();
        assert(await rail.evaluate(el=>el.classList.contains('settled')),'tap/click stops movement');
        const offset=await rail.evaluate(el=>el.scrollLeft);
        await page.waitForTimeout(500);
        assert(Math.abs(await rail.evaluate(el=>el.scrollLeft)-offset)<1,'no restart after tap');
      }
      await page.emulateMedia({reducedMotion:'reduce'});
      await open(home);
    }
    if(deepView){await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});await page.waitForFunction(()=>window.scrollY===0);await page.screenshot({path:path.join(out,lang+'-'+width+'-home-full.png'),fullPage:true,animations:'disabled'});}

    assert.equal(await nav.locator('a').count(),5,'one conventional navigation');
    assert.deepEqual(await nav.locator('a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))),[services,catalogue,de?'/wissen/':'/en/insights/',contactPath,counterpart]);
    // Keyboard, ordinary mobile disclosure, real case route, Back and reload.
    await open(home);
    const skip=page.locator('app-header .skip-link');await page.keyboard.press('Tab');
    assert(await skip.evaluate(e=>document.activeElement===e),'skip link is first focus');
    await page.keyboard.press('Enter');await page.waitForFunction(()=>location.hash==='#content');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'content');
    await page.keyboard.press('Tab');
    assert(await page.locator('.stitch-home-hero .hero-actions a').evaluate(e=>document.activeElement===e),'Workflows is first after skip');
    await page.keyboard.press('Enter');await page.waitForURL(origin+catalogue);
    await page.goBack();await page.waitForURL(origin+home+'#content');
    if(await menu.isVisible()){
      assert.equal(await menu.getAttribute('aria-expanded'),'false');assert(!await nav.isVisible());
      await menu.focus();await menu.press('Enter');await nav.waitFor({state:'visible'});assert.equal(await menu.getAttribute('aria-expanded'),'true');
      await page.keyboard.press('Escape');await nav.waitFor({state:'hidden'});assert(await menu.evaluate(e=>document.activeElement===e));assert.equal(await menu.getAttribute('aria-expanded'),'false');
      await menu.click();
    }
    await nav.locator('a[href="'+catalogue+'"]').click();await page.waitForURL(origin+catalogue);
    await page.goBack();await page.waitForFunction(p=>location.pathname===p,home);
    await page.reload();assert.equal(new URL(page.url()).pathname,home);
    const homeContact=page.locator('.hero-actions button');await homeContact.click();
    await page.locator('[role="dialog"]').waitFor();await page.waitForFunction(()=>document.activeElement?.id==='contact-dialog-title');
    await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('main').inert);
    await page.waitForFunction(el=>document.activeElement===el,await homeContact.elementHandle());
    // Existing process-automation enquiry moves into the first viewport, without a duplicate at the end.
    const heroOrderService=de?'/leistungen/prozessautomatisierung/':'/en/process-automation/';
    await open(heroOrderService);await page.evaluate(()=>document.fonts.ready);
    await checkLayout('process hero contact');
    const orderContact=page.locator('.page-hero .hero-actions button[data-cta="contact-process-automation-'+lang+'"]');
    assert.equal(await orderContact.count(),1,'one existing process contact action in the hero');
    assert.equal(await page.locator('.final-cta button[data-cta="contact-process-automation-'+lang+'"]').count(),0,'no duplicate process contact action');
    assert.equal((await orderContact.innerText()).trim(),de?'Kontakt':'Contact','unchanged CTA copy');
    const orderBox=await orderContact.boundingBox();
    assert(orderBox && orderBox.x>=0 && orderBox.x+orderBox.width<=width && orderBox.y>=0 && orderBox.y+orderBox.height<=height && orderBox.height>=44,'process CTA fully visible in first viewport at '+width+'px');
    assert.equal(await page.locator('#contact-form').count(),1,'legacy contact fragment remains');
    if(!de){
      const retryCta=page.locator('#n8n-repair-test button[data-cta="contact-process-automation-en"]');
      assert.equal(await retryCta.count(),1,'one automation enquiry in the retry evidence');
      assert.equal((await retryCta.textContent()).trim(),'Discuss your workflow');
    }
    await shot('process-hero-cta');
    const requestsBefore=intercepted.length;
    await orderContact.focus();await orderContact.press('Enter');
    const orderDialog=page.locator('[role="dialog"]');await orderDialog.waitFor();
    assert.equal(await orderDialog.locator('select').inputValue(),'process-automation','same contact topic');
    assert.equal(await orderDialog.locator('option[value="n8n-repair"]').count(),0,'no separate repair offer');
    await page.keyboard.press('Escape');await orderDialog.waitFor({state:'hidden'});
    await page.waitForFunction(el=>document.activeElement===el,await orderContact.elementHandle());
    assert.equal(intercepted.length,requestsBefore,'no contact submission');
    result.processHeroCta={path:heroOrderService,viewport:width,button:orderBox,topic:'process-automation',noDuplicate:true};
    if (width === 320 || width === 1440) {
      const trigger = await require('./n8n-order-entry.cjs')(page,origin,de);
      await checkLayout('n8n order automation');
      await shot('n8n-order-entry');
      await trigger.press('Enter');
      await orderDialog.waitFor();
      assert.equal(await orderDialog.locator('select').inputValue(),'process-automation');
      await page.keyboard.press('Escape');
      await page.waitForFunction(el => document.activeElement === el, await trigger.elementHandle());
      await page.addStyleTag({content:'html {font-size:200% !important}'});
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),'n8n automation at 200% text');
      assert.equal(intercepted.length,requestsBefore,'regional journey does not submit');
    }
    if (width === 390 || width === 1440) {
      const sector = de ? '#branchen' : '#industries';
      await open(services + sector);
      assert.equal(await page.locator('.page-hero .hero-actions button').count(),1);
      assert.equal(await page.locator('.page-hero .hero-actions a, main .supporting-details').count(),0);
      assert.deepEqual(await page.locator('main :is(#angebot,#offer) .item-card h3').allTextContents(),areas);
      const sectorLinks = page.locator(sector + ' .item-card a');
      assert.equal(await sectorLinks.count(),5);
      await page.keyboard.press('Tab');
      assert(await sectorLinks.first().evaluate(el=>el.matches(':focus-visible')),'first example reachable by keyboard');
      const examplePath = await sectorLinks.first().getAttribute('href');
      await page.keyboard.press('Enter');
      await page.waitForURL(origin + examplePath);
      await page.goBack();
      await page.waitForURL(origin + services + sector);
      await page.waitForFunction(id => document.querySelector(id)?.getBoundingClientRect().top < innerHeight && document.querySelector(id)?.getBoundingClientRect().bottom > 0, sector);
      assert.equal(await page.locator('.final-cta #' + (de ? 'zusammenarbeit' : 'working-together')).count(),1);
      result.qaContact = await require('./browser-qa-contact.cjs')({ ctx, origin, services, catalogue, lang, width, out });
    }
    if(deepView){
      await open(home+'#studio');assert(await page.locator('#studio').isVisible());
      // All of the substantive V4 template families, plus retained detail variants.
      result.families=[];
      for(const [label,dePath,enPath] of routePairs){
        const destination=de?dePath:enPath;await open(destination);
        await checkLayout(label);await shot('family-'+label);await checkImages(page.locator('main'));
        if(['angular-qa','about'].includes(label))assert.doesNotMatch(await page.locator('.page-hero').innerText(),/EPLAN/i,label+' must not rely on employer');
        if(label==='accounting')assert.doesNotMatch(await page.locator('main').innerText(),/ohne Risiko|risk.free/i,'no unqualified accounting guarantee');
        if(label==='contact')assert.equal(await page.locator('main form').count(),1,'one inline contact form');

        const langLink=page.locator('app-header .language-link');
        assert.equal(await langLink.getAttribute('href'),de?enPath:dePath,label+' locale counterpart');
        result.families.push(label);
      }
      // Prove the language switch travels to the counterpart, not the opposite homepage.
      const langPath=de?'/en/cases/accounting/':workflowPath('buchhaltung/');
      await open(de?workflowPath('buchhaltung/'):'/en/cases/accounting/');
      if(await menu.isVisible())await menu.click();
      await page.locator('app-header .language-link').click();await page.waitForURL(origin+langPath);
      assert.equal(await page.locator('html').getAttribute('lang'),de?'en':'de');
      await open(catalogue);
      const unloadingPath = de ? workflowPath('n8n/messe-stuttgart-zeitfenster/') : '/en/cases/n8n/stuttgart-unloading-slot/';
      const categories=['all','accounting','orders','communication','repair','property'];
      const filters=page.locator('select.catalogue-filter');
      const caseRows=page.locator('article[data-technologies]');
      const toolsOnCases=await caseRows.evaluateAll(rows=>[...new Set(rows.flatMap(r=>r.dataset.technologies.split('|')))].sort());
      // The public marketing strip omits Mistral, which requires written clearance.
      const additionalTools=['Google Drive','Playwright','Slack','WhatsApp'];
      assert.deepEqual([...names].sort(),[...toolsOnCases.filter(n=>n!=='Mistral'),...additionalTools].sort(),'documented tools plus exactly the approved additional platform names');
      assert(!names.includes('Angular') && !names.includes('MCP'),'exclude framework and protocol from strip');
      assert.deepEqual(await page.locator('.workflow-group').evaluateAll(groups => groups.map(group => group.dataset.platform)),
        ['n8n','Make','Mistral','Power Automate','DATEV','sevdesk','HubSpot','Dolibarr','Tryton','Fava','WISO MeinBüro']);
      const datevGroup = page.locator('.workflow-group[data-platform="DATEV"]');
      assert.equal(await datevGroup.locator('article').count(),7);
      assert.equal(await datevGroup.locator('article:visible').count(),3);
      assert.match(await datevGroup.locator('.expand-group').innerText(),de ? /Alle 7 Fälle ansehen/ : /View all 7 cases/);
      assert.deepEqual(await page.locator('#technology option').evaluateAll(options => options.slice(1,11).map(o => o.value)),
        ['n8n','Make','Mistral','Power Automate','DATEV','Lexware Office','sevdesk','HubSpot','Dolibarr','Tryton']);
      const workshop = page.locator('#werk-17[data-category="orders"]');
      assert(await workshop.isVisible(), 'Werk 17 is visible before expanding the catalogue');
      assert.equal(await workshop.locator('a').getAttribute('href'),catalogue+'n8n/werk-17/');
      assert.equal(await workshop.locator('img').count(),0,'Werk 17 original is on the detail page');
      const bundleRow=page.locator('.stitch-catalogue article#bundle-stock');
      assert.equal(await bundleRow.getAttribute('data-category'),'orders');
      assert.equal(await bundleRow.locator('a').getAttribute('href'),bundlePaths[de?0:1]);
      const reportRow=page.locator('.stitch-catalogue article#work-reports[data-category=orders]');
      assert.equal(await reportRow.locator('a').getAttribute('href'),de?workflowPath('n8n/arbeitsnachweise/'):'/en/cases/n8n/work-reports/');
      const lexwareRow=page.locator('.stitch-catalogue article#lexware-access');
      assert.equal(await lexwareRow.getAttribute('data-category'),'accounting');
      assert.equal(await lexwareRow.locator('a').getAttribute('href'),de?workflowPath('n8n/lexware-zugriff/'):'/en/cases/n8n/lexware-access/');
      const trytonRow=page.locator('.stitch-catalogue article#tryton-drafts');
      const trytonPath=de?workflowPath('tryton/auftragsentwurf/'):'/en/cases/tryton/order-draft/';
      assert.equal(await trytonRow.getAttribute('data-category'),'orders');
      assert.equal(await trytonRow.locator('a').getAttribute('href'),trytonPath);
      assert.equal(await page.locator('#stuttgart-unloading[data-category=orders] a').getAttribute('href'), unloadingPath);
      result.directory = await require('./browser-directory.cjs')(page, categories, de);
      for(const id of ['cases','dolibarr','mistral-workflows','power-automate-workflows']){
        await open(catalogue+'#'+id);
        assert.equal(await page.locator('#'+id).count(),1,'legacy catalogue fragment '+id);
      }
      assert.equal(await page.locator('[data-platform="Power Automate"] article:visible').count(),8);
      if(!await page.locator('select.catalogue-filter').isVisible())await page.locator('.task-toggle').click();
      await filters.selectOption('property');
      await page.evaluate(()=>{location.hash='power-automate-form-intake';});
      await page.locator('#power-automate-form-intake a').waitFor();
      assert(await page.locator('#power-automate-form-intake a').isVisible());
      if(width===390) {
        const accounting=de?workflowPath('buchhaltung/'):'/en/cases/accounting/';
        for(const id of ['fragen','datev']){
          await open(accounting+'#'+id);assert.equal(await page.locator('#'+id).count(),1,'legacy accounting fragment '+id);
        }
      }
      // Follow the property management case on mobile and desktop with reduced motion.
      const checkLabEvidence = async slug => {
        const flow = page.locator('#workflow .node-evidence');
        assert.equal(await flow.locator('.flow-map img').getAttribute('src'), '/workflow-evidence/n8n-lab/' + slug + '.png');
        assert.equal(await flow.locator('.flow-parts details').count(), slug === 'handover' ? 5 : 3);
        assert.equal(await flow.locator('details[open] img').getAttribute('src'), '/workflow-evidence/n8n-lab/' + slug + '-branch.png');
        assert.equal(await page.locator('.hero-result-panel dl > div').count(), 3);
        assert.equal(await page.locator('#result .workflow-captures img').count(), 2);
      };
      const handover = de ? workflowPath('n8n/verwalterwechsel/') : '/en/cases/n8n/property-handover/';
      await open(catalogue);
      await page.locator('.task-toggle').click();
      await filters.selectOption('property');
      const viewHandover = page.locator('#property-handover a');
      await viewHandover.waitFor();
      assert.equal(await viewHandover.getAttribute('href'), handover);
      const handoverShot = async label => {
        const proofWidth = width === 390 ? 375 : 1440;
        await page.setViewportSize({width: proofWidth, height});
        await checkLayout(label);
        await page.screenshot({path: path.join(out, lang + '-' + proofWidth + '-' + label + '.png'), fullPage: true, animations: 'disabled'});
        await page.setViewportSize({width, height});
      };
      await handoverShot('property-catalogue');
      await viewHandover.press('Enter');
      await page.waitForURL(origin + handover);
      await checkLayout('property handover');
      await checkLabEvidence('handover');
      assert.match(await page.locator('#workflow figcaption').innerText(), /Keine Verbindung zu etg24|No connection to etg24/);
      await checkImages(page.locator('main'));
      assert.equal(await page.locator('app-header .language-link').getAttribute('href'), de ? '/en/cases/n8n/property-handover/' : workflowPath('n8n/verwalterwechsel/'));
      await shot('property-handover');
      await handoverShot('property-handover');
      const missingRecord = page.locator('#workflow details').filter({hasText: 'C04'});
      const recordSummary = missingRecord.locator('summary');
      await recordSummary.press('Enter');
      const recordSource = missingRecord.locator('button');
      await recordSource.press('Enter');
      const recordView = page.locator('dialog.capture-viewer[open]');
      await recordView.waitFor();
      assert.equal(await recordView.locator('img').getAttribute('src'), '/workflow-evidence/n8n-lab/handover-missing.png');
      await recordView.locator('.capture-zoom-button').click();
      await recordView.locator('.capture-viewport.actual-size').waitFor();
      await page.keyboard.press('Escape');
      await recordView.waitFor({state: 'hidden'});
      assert(await recordSource.evaluate(e => e === document.activeElement));
      await recordSummary.press('Enter');
      await page.locator('#workflow a[href$="#result"]').click();
      await page.waitForURL(origin + handover + '#result');
      assert.equal(await page.locator('#result a[href="' + catalogue + '"]').count(), 1);
      const start = contactTrigger(page), enquiry = page.locator('[role=dialog] form');
      await start.press('Enter');
      await enquiry.waitFor();
      assert.equal(await enquiry.locator('select').inputValue(), 'process-automation');
      const addressField = enquiry.locator('[formcontrolname=email]');
      await addressField.fill('invalid');
      await addressField.press('Tab');
      await enquiry.locator('[formcontrolname=email].ng-invalid').waitFor();
      await addressField.fill('qa@example.invalid');
      await enquiry.locator('[formcontrolname=email].ng-valid').waitFor();
      await addressField.fill('');
      await page.keyboard.press('Escape');
      await page.waitForFunction(el => document.activeElement === el, await start.elementHandle());
      await start.press('Enter');
      await page.waitForFunction(() => document.activeElement?.id === 'contact-dialog-title');
      await page.keyboard.press('Escape');
      await enquiry.waitFor({state: 'hidden'});
      assert.equal(intercepted.length, requestsBefore, 'no contact submission from handover');
      if (width === 1366) {
        await page.setViewportSize({width: width / 2, height: height / 2});
        await checkLayout('property handover at 200% zoom equivalent');
        await page.setViewportSize({width, height});
      }
      result.propertyHandover = {path: handover, checked: ['catalogue', 'editor', 'result', 'email correction', 'reopen']};

      // Reach the draft report from the orders filter and switch to the same case.
      await open(catalogue);
      await page.locator('.task-toggle').click();
      await filters.selectOption('orders');
      const trytonLink=trytonRow.locator('a');
      await trytonLink.waitFor({state:'visible'});
      await trytonLink.focus();await trytonLink.press('Enter');await page.waitForURL(origin+trytonPath);
      await checkLayout('Tryton from orders');await checkImages(page.locator('main'));
      const report=page.locator('main');
      for(const reference of ['MENZ-PO-025','MENZ-PO-001','LAB-2026-001'])assert((await report.innerText()).includes(reference),reference);
      for(const image of ['tryton-drafts.jpg','tryton-readback.jpg']){
        const proof=report.locator('img[src="/workflow-evidence/'+image+'"]');
        assert.equal(await proof.count(),1);
        assert((await proof.getAttribute('alt')).trim());
      }
      await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
      await page.waitForFunction(()=>window.scrollY===0);
      await page.screenshot({path:path.join(out,lang+'-'+width+'-tryton-order.png'),fullPage:true,animations:'disabled'});
      if(await menu.isVisible())await menu.click();
      await page.locator('app-header .language-link').click();
      await page.waitForURL(origin+(de?'/en/cases/tryton/order-draft/':workflowPath('tryton/auftragsentwurf/')));
      assert.equal(await page.locator('html').getAttribute('lang'),de?'en':'de');
      // Verify contextual CTA entry points, not just the topic picker.
      await open(home);
      const proofPaths={
        dolibarr:await proofLink(page,'dolibarr-order').getAttribute('href'),
        invoice:invoiceDetail,
        eInvoice:await proofLink(page,'e-invoice-home').getAttribute('href'),
        journal:await proofLink(page,'journal-delivery-home').getAttribute('href'),
        retry:de?workflowPath('n8n/retry-reparatur/'):'/en/cases/n8n/retry-repair/'
      };
      assert.equal(proofPaths.dolibarr,de?workflowPath('dolibarr/kundenauftrag/'):'/en/cases/dolibarr/customer-order/');
      assert.equal(proofPaths.eInvoice,de?workflowPath('e-rechnung/'):'/en/cases/e-invoicing/');
      assert.equal(proofPaths.journal,de?workflowPath('n8n/telegram-belegjournal/'):'/en/cases/n8n/telegram-receipt-journal/');

      // Order entry: follow the actual same-language links, including a repeat after Back.
      const orderService = de ? '/leistungen/prozessautomatisierung/' : '/en/process-automation/';
      await open(orderService);
      const viewOrder = page.locator('main #' + (de ? 'praxis' : 'examples') + ' a[href="' + proofPaths.dolibarr + '"]');
      await viewOrder.click();
      await page.waitForURL(origin + proofPaths.dolibarr);
      const orderReturn = page.locator('main #result a[href="' + orderService + '"]');
      await orderReturn.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      assert(await orderReturn.evaluate(el => document.activeElement === el), 'Dolibarr return link receives keyboard focus');
      await orderReturn.evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
      await shot('dolibarr-return');
      await page.keyboard.press('Enter');
      await page.waitForURL(origin + orderService);
      await page.goBack();
      await page.waitForURL(origin + proofPaths.dolibarr);
      await orderReturn.click();
      await page.waitForURL(origin + orderService);
      result.orderEntry = { service: orderService, example: proofPaths.dolibarr, returnedBy: ['keyboard', 'click'] };

      for(const [url,expectedTopic] of [[bundlePaths[de?0:1],'process-automation'],[proofPaths.dolibarr,'erp-order'],[proofPaths.retry,'process-automation'],[proofPaths.eInvoice,'invoice-review'],[proofPaths.journal,'process-automation'],[de?workflowPath('n8n/lexware-zugriff/'):'/en/cases/n8n/lexware-access/','process-automation'],[unloadingPath,'process-automation'],[trytonPath,'process-automation']]) {
        await open(url);
        if (url === bundlePaths[de?0:1]) {
          await checkLabEvidence('bundles');
          assert.equal(await page.locator('main img[src="/workflow-evidence/captures/bundle-stock-readback.png"]').count(), 1);
        }
        if (url === unloadingPath) {
          await checkLabEvidence('unloading');
          if (width === 390) {
            const shots = page.locator('#workflow .flow-map, #workflow .flow-parts button, #result .workflow-captures button');
            assert.equal(await shots.count(), 6);
            for (const trigger of await shots.all()) {
              const detail = trigger.locator('xpath=ancestor::details[1]');
              const expand = await detail.count() && !await detail.evaluate(el => el.open);
              if (expand) await detail.locator('summary').press('Enter');
              await trigger.press('Enter');
              const viewer = page.locator('dialog.capture-viewer[open]');
              await viewer.waitFor();
              await viewer.locator('img').evaluate(img => img.decode());
              assert.equal(await viewer.locator('img').getAttribute('src'), await trigger.getAttribute('data-capture-src'));
              assert(await viewer.locator('.capture-close').evaluate(el => el === document.activeElement));
              await viewer.locator('.capture-zoom-button').press('Enter');
              const viewport = viewer.locator('.capture-viewport.actual-size');
              const edges = await viewport.evaluate(box => {
                const image = box.querySelector('img');
                const frame = box.getBoundingClientRect();
                box.scrollLeft = 0;
                const left = image.getBoundingClientRect().left - frame.left;
                box.scrollLeft = box.scrollWidth;
                const right = frame.right - image.getBoundingClientRect().right;
                return { left, right, width: image.clientWidth, original: image.naturalWidth };
              });
              assert.equal(edges.width, edges.original);
              assert(edges.left >= -1 && edges.right >= -1, 'Both image edges must be reachable at 100%');
              await page.keyboard.press('Escape');
              await viewer.waitFor({ state: 'hidden' });
              await page.waitForFunction(el => el === document.activeElement, await trigger.elementHandle());
              if (expand) await detail.locator('summary').press('Enter');
            }
          }
          assert.match(await page.locator('#workflow figcaption').innerText(), de ? /35 Meldungen/ : /35 updates/);
          await checkLayout('Stuttgart unloading slot');
          await shot('stuttgart-unloading');
        }
        const entry=contactTrigger(page);await entry.click();
        const choice=page.locator('[role=dialog] select');await choice.waitFor();assert.equal(await choice.inputValue(),expectedTopic,'case CTA '+expectedTopic);
        await page.keyboard.press('Escape');await page.locator('[role=dialog]').waitFor({state:'hidden'});await page.waitForFunction(el=>document.activeElement===el,await entry.elementHandle());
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
        for(const [alias,target] of [['repair-example',proofPaths.retry],['retry-repair',proofPaths.retry],['invoice-review',proofPaths.invoice]]){
          await open(home+'#'+alias);await page.waitForURL(origin+target);
          assert.equal(new URL(page.url()).pathname,target,'retired home case alias '+alias);
          await page.reload();assert.equal(new URL(page.url()).pathname,target);
        }
      }
      // Legacy direct detail fragments must reopen native disclosure ancestors, not drop evidence.
      for(const [proof,id] of [[proofPaths.invoice,'workflow'],[proofPaths.invoice,'steps'],[proofPaths.invoice,'result'],[proofPaths.dolibarr,'screenshots']]){
        await open(proof+'#'+id);
        await page.waitForFunction(id=>{
          const el=document.getElementById(id);if(!el)return false;
          for(let d=el.closest('details');d;d=d.parentElement?.closest('details'))if(!d.open)return false;
          const supporting=el.querySelector(':scope > .container > details.supporting-details');
          if(supporting&&!supporting.open)return false;
          return el.checkVisibility({checkVisibilityCSS:true});
        },id);
        assert(await page.locator('#'+id).isVisible(),'detail fragment reopened '+id);
        if(id==='workflow'){
          const full=page.locator('#workflow .flow-intro .btn:visible').first();
          await full.click();const modal=page.locator('dialog[open]');await modal.waitFor();
          const fullImage=modal.locator('img').first();await fullImage.evaluate(e=>e.decode());
          assert(await fullImage.evaluate(e=>e.naturalWidth>332),'full original remains accessible, not just lead crop');
          await shot('original-full');await page.keyboard.press('Escape');await modal.waitFor({state:'hidden'});
          assert(await full.evaluate(e=>document.activeElement===e),'full original restores focus');
        }
      }
      // Resolve the detail from the real link (German slug is not assumed).
      await openInvoiceFromCatalogue(page);
      const original = page.locator('.invoice-original .workflow-original');
      assert(await original.isVisible());
      assert.match(await original.locator('img').getAttribute('src'), /n8n-invoice-review-nodes\.png$/);
      assert.equal(await page.locator('.compact-disclosure details:has(#workflow)').first().evaluate(el => el.open), false);
      assert.equal(await page.locator('#workflow .flow-map').isVisible(), false);
      await original.click();await page.locator('dialog[open]').waitFor();await shot('original');
      await page.keyboard.press('Escape');await page.locator('dialog[open]').waitFor({state:'hidden'});assert(await original.evaluate(e=>document.activeElement===e));
      const trigger=contactTrigger(page);await trigger.click();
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
      await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('main').inert);await page.waitForFunction(el=>document.activeElement===el,await trigger.elementHandle());
      await trigger.click();await select.selectOption('process-automation');
      const retained='A different n8n draft while the old request is pending.';
      await msg.fill(retained);assert(await form.locator('[type=submit]').isDisabled());await msg.focus();
      finishOld();await page.waitForFunction(()=>!document.querySelector('[role=dialog] [type=submit]').disabled);
      assert.equal(await select.inputValue(),'process-automation');assert.equal(await msg.inputValue(),retained);
      assert(await msg.evaluate(e=>document.activeElement===e));assert.equal(await form.locator('[role=status]').count(),0);
      await page.keyboard.press('Escape');
      // Header's normal contact link navigates to the inline page (no modal).
      if(await menu.isVisible())await menu.click();
      await nav.locator('a[href="'+contactPath+'"]').click();await page.waitForURL(origin+contactPath);
      assert.equal(await page.locator('[role="dialog"]').count(),0);
      await open(contactPath+'?topic=n8n-repair');
      assert.equal(await page.locator('.contact-dialog.embedded select').inputValue(),'process-automation','legacy n8n query');
      await open(contactPath+'?topic=erp-order&unused=omit-this#private');
      const inline=page.locator('.contact-dialog.embedded');assert.equal(await page.locator('form').count(),1);
      assert.equal(await page.locator('[role="dialog"]').count(),0);
      assert.equal(await inline.locator('select').inputValue(),'erp-order');
      await inline.locator('button[type=submit]').click();await page.waitForFunction(()=>document.activeElement?.getAttribute('formcontrolname')==='name');
      await inline.locator('[formcontrolname=name]').fill('QA');await inline.locator('[formcontrolname=email]').fill('not-an-email');
      const note=inline.locator('textarea'),send=inline.locator('[type=submit]');
      await note.fill('short');await send.click();
      await page.waitForFunction(()=>document.activeElement?.getAttribute('formcontrolname')==='email');
      assert.equal(intercepted.length,1,'invalid enquiry must not reach network');
      await inline.locator('[formcontrolname=email]').fill('qa@example.invalid');
      await note.fill('Test process only, no real data.');respond=r=>r.fulfill({status:503,body:'local-test'});
      await send.click();await inline.locator('[role=alert]').last().waitFor();assert.equal(await note.inputValue(),'Test process only, no real data.');
      respond=async r=>{await new Promise(r=>setTimeout(r,200));return r.fulfill({status:202,body:'local-test'});};
      await send.dblclick({force:true});await inline.locator('[role=status]').waitFor();assert.equal(intercepted.length,3);
      assert.equal(intercepted[2].page_url,origin+(de?'/kontakt/':'/en/contact/'));assert.equal(intercepted[2].contact_context,'process-automation');assert.equal(intercepted[2].contact_variant,'erp-order');
      assert.equal(await note.inputValue(),'');assert.equal(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]).includes('qa@example.invalid')),false);
      assert(!JSON.stringify(intercepted[2]).includes('omit-this')&&!JSON.stringify(intercepted[2]).includes('#private'),'query and hash must not leak');
      await note.fill('Test process only, third accepted submission is not allowed.');
      await send.click();await inline.locator('[role=alert]').last().waitFor();assert.equal(intercepted.length,3);
      assert.equal(await note.inputValue(),'Test process only, third accepted submission is not allowed.');
      // Independent tab = clean session quota. Verify reopen and topic-switch-back while pending.
      const duplicateTab=await ctx.newPage();duplicateTab.setDefaultTimeout(7500);duplicateTab.on('pageerror',e=>errors.push(String(e)));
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
        await openInvoiceFromCatalogue(duplicateTab);
        const entry=contactTrigger(duplicateTab);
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
    // Run the same focused editorial assertions at compact/mobile/desktop
    // widths independently of the more expensive legacy deep-family audit.
    if([320,390,1366,1440].includes(width)){
      const editorialReflow=async label=>{
        const layout=await page.locator('main .editorial').evaluate(root=>{
          const selector='h1, .featured-article, .featured-preview, .featured-preview figcaption, .related-cases, .related-case, .evidence-figure, .evidence-figure figcaption, .proof-card, .proof-table, .proof-table caption, .proof-table th, .proof-table td, .proof-source, .original-link';
          const tolerance=1.5, problems=[], measurements=[];
          const right=window.innerWidth;
          for(const node of root.querySelectorAll(selector)){
            if(!node.getClientRects().length)continue;
            const rect=node.getBoundingClientRect();
            const style=getComputedStyle(node);
            const name=node.tagName+'.'+node.className;
            measurements.push({name,left:rect.left,right:rect.right,width:rect.width,clientWidth:node.clientWidth,scrollWidth:node.scrollWidth});
            if(rect.left< -tolerance || rect.right>right+tolerance)problems.push(name+' outside viewport');
            if(node.clientWidth>0 && node.scrollWidth>node.clientWidth+tolerance)problems.push(name+' internal horizontal overflow');
            const range=document.createRange();
            range.selectNodeContents(node);
            for(const fragment of range.getClientRects()){
              if(fragment.width===0||fragment.height===0)continue;
              if(fragment.left<rect.left-tolerance||fragment.right>rect.right+tolerance||fragment.left< -tolerance||fragment.right>right+tolerance)problems.push(name+' text/content fragment is clipped horizontally');
              if(['hidden','clip'].includes(style.overflowY)&&(fragment.top<rect.top-tolerance||fragment.bottom>rect.bottom+tolerance))problems.push(name+' text/content fragment is clipped vertically');
            }
          }
          return {problems,measurements};
        });
        assert.deepEqual(layout.problems,[],label+' reflow at '+width+'px');
        return layout.measurements;
      };
      // Editorial proof: use the actual supported browser runner, never a simulated view.
      const editorialIndex=de?'/wissen/':'/en/insights/';
      const editorialArticle=de?'/wissen/bestellungen-sicher-pruefen/':'/en/insights/check-orders-safely/';
      const editorialCounterpart=de?'/en/insights/check-orders-safely/':'/wissen/bestellungen-sicher-pruefen/';
      await open(editorialIndex);
      await checkLayout('editorial index');
      const articleCount = 8 + addedArticlePairs;
      assert.equal(await page.locator('.featured-article').count(),articleCount,'all editorial articles');
      assert.equal(await page.locator('.related-case').count(),4,'four real case links');
      assert.equal(await page.locator('main .original-link').count(),0,'no original capture link on the index');
      assert.equal(await page.locator('#order-review .featured-preview img').getAttribute('src'),'/workflow-evidence/make/order-canvas.png');
      assert.deepEqual(await page.locator('.featured-article').evaluateAll(cards=>cards.map(c=>c.querySelectorAll('a').length)),Array(articleCount).fill(1),'one link per article');
      assert.equal(await page.locator('#order-review .featured-read a').getAttribute('href'),editorialArticle);
      assert.equal(await page.locator('.featured-meta span').count(),articleCount,'one topic per article');
      assert.equal(await page.locator('main .editorial time, main .editorial .byline').count(),0,'no date or byline in index');
      assert.doesNotMatch(await page.locator('main .editorial').innerText(),/Hugo Martin|Test vom|Test dated|\d{2}\.\d{2}\.20\d\d|\d+ December 20\d\d|20\d\d-\d\d-\d\d|Originalaufnahme öffnen|Open original capture/,'no redundant presentation metadata in index');
      await checkImages(page.locator('main'));
      const indexReflow=await editorialReflow('editorial index');
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:path.join(out,lang+'-'+width+'-editorial-index.png'),fullPage:true,animations:'disabled'});
      const assertCapture = async trigger => {
        const address=page.url(), src=await trigger.getAttribute('data-capture-src');
        await trigger.press('Enter');
        const popup=page.locator('dialog.capture-viewer[open]'); await popup.waitFor();
        const image=popup.locator('img'); await image.evaluate(e=>e.decode());
        assert.equal(await image.getAttribute('src'),src); assert.equal(page.url(),address);
        assert(await popup.locator('.capture-close').evaluate(e=>e===document.activeElement),'close has focus');
        await popup.locator('.capture-zoom-button').click();
        await popup.locator('.capture-viewport.actual-size').waitFor();
        const size=await image.evaluate(e=>[e.clientWidth,e.clientHeight,e.naturalWidth,e.naturalHeight]);
        assert.deepEqual(size.slice(0,2),size.slice(2),'100% display preserves source pixels');
        await page.keyboard.press('Escape'); await popup.waitFor({state:'hidden'});
        assert.equal(page.url(),address); assert(await trigger.evaluate(e=>e===document.activeElement),'restore trigger focus');
      };
      const readings = [
        ['n8n-retry', '/wissen/n8n-retry-dubletten-vermeiden/', '/en/insights/avoid-n8n-retry-duplicates/', 4, 4],
        ['wiso-entries', '/wissen/wiso-buchungssaetze-lesen/', '/en/insights/read-wiso-entries/', 3, 1],
        ['xrechnung', '/wissen/xrechnung-zahlbetrag-pruefen/', '/en/insights/xrechnung-amount-due/', 6, 2],
        ['dolibarr-order', '/wissen/dolibarr-kundenauftrag-api-pruefen/', '/en/insights/check-dolibarr-order/', 5, 2],
        ['belegjournal', '/wissen/belegfotos-journal-erfassen/', '/en/insights/record-document-photos/', 2, 3],
        ['service-voice-note', '/wissen/sprachnotizen-servicemeldungen/', '/en/insights/prepare-service-voice-notes/', 5, 1],
         ['xrechnung-read-error', '/wissen/xrechnung-datei-nicht-lesbar/', '/en/insights/xrechnung-unreadable-file/', 4, 1],
        // Run the new guides' detailed visual checks at the two review widths.
        ...(!before && [390, 1440].includes(width) ? [
        ["goods-receipt-balance", "/wissen/restmenge-im-wareneingang-pruefen/", "/en/insights/check-outstanding-goods-receipts/", 4, 2],
        ["dolibarr-draft-read", "/wissen/dolibarr-auftragsabfrage-pruefen/", "/en/insights/check-a-dolibarr-order-read/", 5, 2],
        ["supplier-invoice-reversal", "/wissen/storno-einer-eingangsrechnung-nachvollziehen/", "/en/insights/trace-a-supplier-invoice-reversal/", 4, 1],
        ["corrected-complaint", "/wissen/korrigierte-reklamation-zuordnen/", "/en/insights/match-a-corrected-complaint/", 3, 2],
        ["invoice-review-queue", "/wissen/rechnungsdaten-zur-pruefung-vormerken/", "/en/insights/queue-invoice-data-for-review/", 3, 2],
        ["ocr-carton-count", "/wissen/fehlende-menge-im-lieferschein-pruefen/", "/en/insights/check-a-missing-delivery-note-quantity/", 3, 2],
        ["invoice-draft-access", "/wissen/lesezugriff-auf-rechnungsentwuerfe-pruefen/", "/en/insights/test-read-access-to-invoice-drafts/", 4, 1],
        ["installation-access", "/wissen/montagetermin-verschieben-zugang-pruefen/", "/en/insights/recheck-access-after-rescheduling/", 4, 1],
        ["cleaning-acceptance", "/wissen/bestaetigung-fuer-sonderreinigung-pruefen/", "/en/insights/check-extra-cleaning-sign-off/", 3, 1],
        ["drying-tariff-period", "/wissen/tarifzeitraum-fuer-trocknungsstrom-pruefen/", "/en/insights/check-the-tariff-period-for-drying-costs/", 3, 1],
        ["shared-lift-hire", "/wissen/gemeinsame-mietbuehne-rueckgabe-pruefen/", "/en/insights/check-a-shared-lift-before-off-hire/", 4, 1],
        ] : []),
      ];
      result.readings=[];
      for(const [id,german,english,rows,images] of readings){
        const href=de?german:english;
        const entry=page.locator('#'+id+' h2 a');
        assert.equal(await entry.getAttribute('href'),href);
        await entry.click();
        await page.waitForURL(origin+href);
        await checkLayout(id);
        const body=page.locator('main .editorial');
        assert.equal(await body.locator('time, .byline').count(),0);
        assert.equal(await body.locator('figure .capture-trigger img').count(),images);
        await checkImages(body);
        assert.doesNotMatch(await body.innerText(),/Hugo Martin|MENZTEST|2[456]\.12\.2026|2[456] December 2026/);
        assert.equal(await body.locator('.proof-table tr').count(),rows);
        assert.equal(await page.locator('head link[rel=canonical]').getAttribute('href'),'https://www.hugomenz.de'+href);
        assert.equal(await body.locator('.original-link').count(),0);
        assert.equal(await body.locator('.capture-trigger').count(),images);
        assert.equal(await body.locator('.callout.limit').count(),1);
        const sources=await body.locator('.article-close a, .capture-trigger').evaluateAll(links=>links.map(a=>a.getAttribute('href')||a.getAttribute('data-capture-src')));
        assert.equal(new Set(sources).size,sources.length,'each source is linked once');
        for(const trigger of await body.locator('.capture-trigger').all())assert((await trigger.boundingBox()).height>=44,'capture target size');
        await assertCapture(body.locator('.capture-trigger').first());
         if(id==='xrechnung-read-error'){
           assert.equal(await body.locator('.capture-trigger').first().getAttribute('data-capture-src'),'/workflow-evidence/captures/xrechnung-error.webp');
           assert.deepEqual(await body.locator('.proof-table td').allTextContents(),['15','xml-fehler-demo.xml','DATEI_NICHT_LESBAR','Datei lokal prüfen und eine lesbare Beispielkopie hochladen.']);
           assert.equal(await body.locator('.article-close a').count(),1);
           assert.equal(await body.locator('.article-close a').getAttribute('href'),de?workflowPath('e-rechnung/#read-error'):'/en/cases/e-invoicing/#read-error');
           assert.equal(await body.locator('.article-close button').count(),1,'one contact action');
         }
        assert.equal(await page.locator('app-header .language-link').getAttribute('href'),de?english:german);
        if(width<=760){
          const summary=body.locator('.mobile-toc summary');
          await summary.click();
          await body.locator('.mobile-toc a').first().waitFor({state:'visible'});
          await summary.click();
        }
        result.readings.push({id,href,reflow:await editorialReflow(id)});
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
        await page.screenshot({path:path.join(out,lang+'-'+width+'-'+id+'.png'),fullPage:true,animations:'disabled'});
        await open(editorialIndex);
      }
      await page.locator('#order-review .featured-read a').click();
      await page.waitForURL(origin+editorialArticle);
      await checkLayout('editorial article');
      assert.equal(await page.locator('head link[rel=canonical]').getAttribute('href'),'https://www.hugomenz.de'+editorialArticle);
      assert.equal(await page.locator('main .editorial time, main .editorial .byline').count(),0,'no date or byline in article presentation');
      assert.doesNotMatch(await page.locator('main .editorial').innerText(),/Hugo Martin|Test vom 24|test dated 24|24\.12\.2026|24 December 2026/,'no presentation byline or test date in article');
      assert.equal(await page.locator('main figure').count(),4,'four authentic figures');
      assert.equal(await page.locator('main .proof-table tr').count(),6,'six verified test rows');
      const rows=await page.locator('main .proof-table tr').evaluateAll(trs=>trs.map(tr=>[...tr.querySelectorAll('th,td')].map(cell=>cell.textContent.trim())));
      assert.deepEqual(rows,de?[
        ['Vorgang','MF-ORDER-003'],['Referenz','PO-MK-003'],['Betrag (vorgegebene Eingabe)','170,00 €'],
        ['Agent 1','ORDER'],['Agent 2','MATCH'],['Status','REVIEW_PENDING · 1 Datensatz'],
      ]:[
        ['Event ID','MF-ORDER-003'],['Reference','PO-MK-003'],['Amount (supplied input)','170.00 €'],
        ['Agent 1','ORDER'],['Agent 2','MATCH'],['Status','REVIEW_PENDING · 1 record'],
      ],'exact verified Make rows, without a tax classification');
      assert.equal(await page.locator('main aside.callout').count(),3,'three distinct explanatory callouts');
      const originalLinks=page.locator('main .capture-trigger');
      assert.deepEqual(await originalLinks.evaluateAll(links=>links.map(a=>a.getAttribute('data-capture-src'))),['/workflow-evidence/make/order-canvas.png','/workflow-evidence/make/order-nodes-intake.png','/workflow-evidence/make/order-readback.png','/workflow-evidence/make/order-negative.png']);
      for(const trigger of await originalLinks.all()){assert((await trigger.boundingBox()).height>=44,'capture target must be at least 44 px tall'); await assertCapture(trigger);}
      // Exercise the real native close event ordering deterministically: a new
      // activation arrives before the earlier dialog's target-phase close handler.
      // Checking the actual dialog contents and focus catches a lost selection.
      const firstCapture=originalLinks.first(),nextCapture=originalLinks.nth(1);
      await firstCapture.press('Enter');
      const raceDialog=page.locator('dialog.capture-viewer[open]'); await raceDialog.waitFor();
      const raceUrl=page.url(),raceSource=await nextCapture.getAttribute('data-capture-src');
      await nextCapture.evaluate(next=>{
        const dialog=document.querySelector('dialog.capture-viewer[open]');
        dialog.addEventListener('close',()=>next.click(),{capture:true,once:true});
        dialog.close();
      });
      await raceDialog.waitFor();
      assert.equal(await raceDialog.locator('img').getAttribute('src'),raceSource,'queued close must not erase a new capture selection');
      assert.equal(page.url(),raceUrl,'race reopening must not change URL');
      assert(await raceDialog.locator('.capture-close').evaluate(e=>e===document.activeElement),'reopened dialog close button has focus');
      await page.keyboard.press('Escape'); await raceDialog.waitFor({state:'hidden'});
      assert(await nextCapture.evaluate(e=>e===document.activeElement),'reopened dialog restores focus to new trigger');
      if(width<=760){
        assert.equal(await page.locator('.mobile-toc').getAttribute('open'),null,'mobile contents collapsed initially');
        await page.locator('.mobile-toc summary').click();
        await page.locator('.mobile-toc nav a').first().waitFor({state:'visible'});
        await page.locator('.mobile-toc summary').click();
      }else assert(await page.locator('.desktop-toc').isVisible(),'desktop contents visible');
      assert.equal(await page.locator('app-header .language-link').getAttribute('href'),editorialCounterpart,'article language counterpart');
      assert.equal(await page.locator('app-header #primary-nav a.is-active').getAttribute('href'),editorialIndex,'editorial navigation active');
      await checkImages(page.locator('main'));
      const articleReflow=await editorialReflow('editorial article');
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:path.join(out,lang+'-'+width+'-editorial-article.png'),fullPage:true,animations:'disabled'});
      result.editorial={index:editorialIndex,article:editorialArticle,indexOriginalLinks:0,articleOriginalLinks:4,figures:4,viewport:width,indexReflow,articleReflow};
      // Enter through the catalogue, then inspect the local run at native size.
      await open(catalogue);
      if(!await page.locator('select.catalogue-filter').isVisible())await page.locator('.task-toggle').click();
      await page.locator('select.catalogue-filter').selectOption('orders');
      const kitPath=de?workflowPath('n8n/montagesets-pruefen/'):'/en/cases/n8n/kit-check/';
      const kitLink=page.locator('article#kit-check[data-category="orders"] a[href]');
      assert.equal(await kitLink.getAttribute('href'),kitPath);
      await kitLink.click();
      await page.waitForURL(origin+kitPath);
      await checkLayout('kit check');
      await checkImages(page.locator('main'));
      assert.equal(await page.locator('.workflow-captures figure').count(),5);
      await assertCapture(page.locator('.flow-map'));
      await assertCapture(page.locator('.flow-parts details[open] button'));
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:path.join(out,lang+'-'+width+'-kit-check.png'),fullPage:true,animations:'disabled'});
    }
    // Every canonical route at compact mobile, common mobile and desktop sizes.
    // Keep visual artifacts limited to the representative family screenshots above.
    if([320,390,1440].includes(width)){
      const entries=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<url>\s*([\s\S]*?)<\/url>/g)].map(([,block])=>({
        canonical:block.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1],
        alternate:[...block.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map(([,lang,href])=>lang+':'+href).sort()
      }));
      assert.equal(entries.length,175+2*(addedArticlePairs+addedDatevPairs),'canonical inventory including bilingual articles');
      for (const route of [
        workflowPath('tryton/reklamation/'), '/en/cases/tryton/duplicate-complaint/',
        workflowPath('tryton/wareneingang/'), '/en/cases/tryton/goods-receipt/',
        workflowPath('tryton/auftragsfreigabe/'), '/en/cases/tryton/order-approval/',
        workflowPath('tryton/einkaufsbedarf/'), '/en/cases/tryton/purchase-coverage/',
      ]) {
        assert(entries.some(entry => new URL(entry.canonical).pathname === route), 'Tryton canonical ' + route);
      }
      const stuttgartDe='/standorte/stuttgart/',stuttgartEn='/en/locations/stuttgart/',repairRoute='/n8n-beratung-stuttgart/';
      const stuttgartEntries=[stuttgartDe,stuttgartEn,repairRoute].map(route=>entries.filter(e=>new URL(e.canonical).pathname===route));
      for(const [index,route] of [stuttgartDe,stuttgartEn,repairRoute].entries()) assert.equal(stuttgartEntries[index].length,1,'unique Stuttgart canonical '+route);
      const stuttgartAlternates=['de-DE:https://www.hugomenz.de'+stuttgartDe,'en:https://www.hugomenz.de'+stuttgartEn,'x-default:https://www.hugomenz.de'+stuttgartDe].sort();
      for(const [entry] of stuttgartEntries.slice(0,2)) assert.deepEqual(entry.alternate,stuttgartAlternates,'reciprocal Stuttgart locale pair '+entry.canonical);
      assert.deepEqual(stuttgartEntries[2][0].alternate,[],'German n8n automation is distinct, not a Stuttgart translation');
      for(const route of [workflowPath('buchhaltung/wiso-buchungssaetze/'),'/en/cases/accounting/wiso-posting-check/']) assert(entries.some(e=>new URL(e.canonical).pathname===route),'WISO canonical inventory '+route);
      for(const route of [workflowPath('n8n/arbeitsnachweise/'),'/en/cases/n8n/work-reports/']) assert(entries.some(e=>new URL(e.canonical).pathname===route),'work report canonical inventory '+route);
      for (const route of [workflowPath('n8n/messe-stuttgart-zeitfenster/'), '/en/cases/n8n/stuttgart-unloading-slot/']) {
        assert(entries.some(entry => new URL(entry.canonical).pathname === route), 'unloading slot canonical ' + route);
      }
      assert.equal(new Set(entries.map(e=>e.canonical)).size,entries.length,'unique canonical routes');
      result.sitemapRoutes=[];
      for(const entry of entries){
        const route=new URL(entry.canonical).pathname;
        if(route.startsWith('/en/')!==!de)continue;
        // Check the rendered sitemap page once its assets, fonts and layout have settled.
        // Waiting for an extra idle half-second on every route exhausts the browser job.
        await open(route,'load');
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        await checkLayout('sitemap '+route);
        const seo=await page.evaluate(()=>({canonical:[...document.querySelectorAll('head link[rel=canonical]')].map(e=>e.href),alternate:[...document.querySelectorAll('head link[rel=alternate][hreflang]')].map(e=>e.hreflang+':'+e.href).sort()}));
        assert.deepEqual(seo.canonical,[entry.canonical],'canonical '+route);
        assert.deepEqual(seo.alternate,entry.alternate,'hreflang '+route);
        result.sitemapRoutes.push(route);
      }
      assert(result.sitemapRoutes.includes(de?workflowPath('tryton/eingangsrechnung-stornieren/'):'/en/cases/tryton/reverse-supplier-invoice/'),'Tryton reversal in locale inventory');
      assert.equal(result.sitemapRoutes.length,(de?88:87)+addedArticlePairs+addedDatevPairs,'locale inventory including new articles and the German-only n8n page');
    }
    if(width===1366||width===1440){
      // 200% zoom equivalent in layout pixels; independent enlarged text check.
      await page.setViewportSize({width:Math.floor(width/2),height:450});await open(home);await page.addStyleTag({content:'html {font-size:200% !important}'});await page.waitForTimeout(100);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'enlarged text overflow');
    }
    if(!before){assert.equal(externalFontRequests.size,0,'all tested candidate routes must not request external fonts');result.localFontResponses=[...localFontResponses];}
    assert.deepEqual(errors,[],'client error');
   }
   passed++;console.log('PASS',lang,width,result.controls);
  }catch(e){result.error=String(e);console.error('FAIL',lang,width,e.stack||String(e));await page.screenshot({path:path.join(out,lang+'-'+width+'-failure.png')}).catch(()=>{});}
  finally{results.push(result);fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));await ctx.close();}
 }
 console.log(passed+'/'+results.length,browser.version());if(results.length===0||passed!==results.length)process.exitCode=1;
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
