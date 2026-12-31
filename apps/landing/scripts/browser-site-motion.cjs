// Run against the actual prerendered candidate served by browser-audit-v2.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

module.exports = async function checkSiteMotion(browser, origin, out) {
  const results = [];
  for (const [de, width] of [[true,390],[false,1440]]) {
    const lang = de ? 'de' : 'en';
    const height = de ? 844 : 900;
    const pages = [
      [de ? '/' : '/en/', '.stitch-home-proofs h2'],
      [de ? '/workflows/' : '/en/cases/', '.workflow-group[data-platform="DATEV"] > h2'],
      [de ? '/workflows/datev/bestellung-lieferschein-rechnung/' : '/en/cases/datev/match-order-receipt-invoice/', '.section-head > h2:not([id])'],
      [de ? '/leistungen/' : '/en/services/', '.section-head > h2:not([id])'],
      [de ? '/wissen/' : '/en/insights/', '.featured-article > h2'],
      [de ? '/wissen/datev-sandbox-lesetest-einordnen/' : '/en/insights/understand-a-datev-sandbox-read-test/', '.article-section > h2'],
      [de ? '/kontakt/' : '/en/contact/', '.page-hero h1:not([id])'],
    ];
    for (const reduce of [false,true]) {
      const context = await browser.newContext({viewport:{width,height}, isMobile:de, hasTouch:de, reducedMotion:reduce?'reduce':'no-preference', serviceWorkers:'block'});
      await context.route('**/*', route => route.request().method()==='GET' && new URL(route.request().url()).origin===origin ? route.continue() : route.abort());
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on('pageerror', e => errors.push(String(e)));
      try {
        for (const [route, selector] of pages) {
          const response = await page.goto(origin+route, {waitUntil:'domcontentloaded'});
          assert.equal(response.status(),200,route);
          await page.evaluate(()=>document.fonts.ready);
          const target = page.locator(selector+':visible').first();
          await target.waitFor();
          const names = await target.evaluate(e => getComputedStyle(e).animationName);
          const expected = reduce?'none':(await target.evaluate(e=>!!e.querySelector('a,button'))?'menz-surface-in':'menz-arrive');
          assert.equal(names, expected, route+' '+selector+' motion name');
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+' horizontal overflow');
          results.push({lang,width,reduce,route,selector,animation:names});
          console.log('PASS motion',lang,width,reduce?'reduced':'normal',route);
        }
        if (!reduce) {
          await page.goto(origin+(de?'/':'/en/'),{waitUntil:'domcontentloaded'});
          await page.evaluate(()=>document.fonts.ready);
          const images = page.locator('.stitch-evidence-card .brand-cover-art:visible, .home-profile > img:visible');
          await images.first().waitFor();
          const candidate = await images.evaluateAll(elements => elements.findIndex(e => {
            const anchor=e.closest('.stitch-evidence-card,.home-profile');
            const top=anchor.getBoundingClientRect().top + scrollY;
            return top >= innerHeight * .95 && top <= document.documentElement.scrollHeight - innerHeight * .3;
          }));
          assert(candidate >= 0,'expected a scrollable image below the first viewport');
          const image = images.nth(candidate);
          const sample = async fraction => image.evaluate(async (element, fraction) => {
            const anchor=element.closest('.stitch-evidence-card,.home-profile');
            const top=anchor.getBoundingClientRect().top + scrollY;
            scrollTo({top:Math.max(0,top-innerHeight*fraction),behavior:'instant'});
            await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
            return {opacity:Number(getComputedStyle(element).opacity),translate:getComputedStyle(element).translate, top:element.getBoundingClientRect().top};
          },fraction);
          const entering = await sample(.93);
          const settled = await sample(.12);
          assert(entering.opacity < settled.opacity && entering.opacity >= .64 && settled.opacity > .98, 'image should visibly enter without becoming invisible: '+JSON.stringify({entering,settled}));
          assert.notEqual(entering.translate,settled.translate,'image translation should change on scroll');
          await sample(.90);
          await page.screenshot({path:path.join(out,`motion-${lang}-${width}-entering.png`)});
          await sample(.12);
          await page.screenshot({path:path.join(out,`motion-${lang}-${width}-settled.png`)});
          results.push({lang,width,reduce,entrance:{entering,settled}});
          const catalogue = de?'/workflows/':'/en/cases/';
          await page.goto(origin+catalogue,{waitUntil:'networkidle'});
          const toggle=page.locator('.task-toggle');
          await toggle.click();
          // Zoneless Angular can commit the click on the next frame.
          await page.locator('#filter-options').waitFor({state:'visible', timeout:2000});
          assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
          assert(await page.locator('#filter-options').isVisible());
          assert.equal(await page.locator('#filter-options').evaluate(e=>getComputedStyle(e).animationName),'menz-surface-in');
          await page.locator('#technology').selectOption('DATEV');
          const row = page.locator('.workflow-group[data-platform="DATEV"] article a:visible').first();
          await row.evaluate(e=>{e.scrollIntoView({block:'center',behavior:'instant'});e.focus({preventScroll:true});});
          const pos = await row.evaluate(e=>e.getBoundingClientRect().top);
          const href = await row.getAttribute('href');
          assert.equal(await row.locator('.case-arrow').evaluate(e=>getComputedStyle(e).animationName),'none','focused arrow must not animate');
          await row.press('Enter');
          await page.waitForURL(origin+href);
          await page.goBack({waitUntil:'networkidle'});
          await page.evaluate(()=>document.fonts.ready);
          const restored = page.locator(`.workflow-group[data-platform="DATEV"] article a[href="${href}"]`);
          const after = await restored.evaluate(e=>({top:e.getBoundingClientRect().top,focused:document.activeElement===e}));
          assert(after.focused && Math.abs(pos-after.top)<=8,'return anchor/focus '+JSON.stringify({pos,after}));
          results.push({lang,width,reduce,catalogueReturn:{pos,after}});
        }
        assert.deepEqual(errors,[],'page errors in motion check');
      } finally { await context.close(); }
    }
  }
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:390,height:844}, reducedMotion:'no-preference'});
  try {
    const page=await context.newPage();
    await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
    assert(await page.locator('main h1').isVisible(),'SSR title remains visible without JS');
    assert(await page.locator('.stitch-home-proofs h2').isVisible(),'SSR section remains visible without JS');
    results.push({ssrWithoutJs:true});
  } finally { await context.close(); }
  fs.writeFileSync(path.join(out,'site-motion.json'),JSON.stringify(results,null,2));
  console.log('PASS site-wide motion',results.length);
};
