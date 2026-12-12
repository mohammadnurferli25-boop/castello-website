const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:1440,height:1000});
  await page.goto('http://127.0.0.1:4174/',{waitUntil:'networkidle0'});
  await page.screenshot({path:'/tmp/castello-desktop.png'});
  await page.setViewport({width:390,height:844});
  await page.goto('http://127.0.0.1:4174/armada',{waitUntil:'networkidle0'});
  await page.click('#fleet-toggle');
  assert.equal(await page.$$eval('#fleet .fleet-card:not([hidden])',e=>e.length),20);
  await page.click('[data-cat="SUV"]');
  assert.equal(await page.$$eval('#fleet .fleet-card:not([hidden])',e=>e.length),4);
  await page.click('[data-l="id"]');
  assert.equal(await page.$eval('html',e=>e.lang),'id');
  await page.click('#burger');
  assert.equal(await page.$eval('#burger',e=>e.getAttribute('aria-expanded')),'true');
  await page.goto('http://127.0.0.1:4174/booking?car=Toyota+Innova+Reborn&service=1',{waitUntil:'networkidle0'});
  assert.equal(await page.$eval('#fcar',e=>e.value),'Toyota Innova Reborn');
  assert.equal(await page.$eval('#fs',e=>e.selectedIndex),1);
  await page.goto('http://127.0.0.1:4174/tour-batam-3d2n',{waitUntil:'networkidle0'});
  await page.screenshot({path:'/tmp/castello-tour-mobile.png',fullPage:true});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.setJavaScriptEnabled(false);
  await page.goto('http://127.0.0.1:4174/faq',{waitUntil:'networkidle0'});
  assert.equal(await page.$$('#faqs details').then(x=>x.length),18);
  assert.deepEqual(errors,[]);
  console.log('PASS: real Chrome desktop/mobile, fleet filters, language persistence, mobile menu, booking query, no horizontal overflow on tour, FAQ without JavaScript; zero JS errors.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
