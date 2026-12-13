const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {parseHTML} = require('linkedom');
const pages = ['index.html','tentang.html','armada.html','testimoni.html','blog.html','faq.html','booking.html'];
const script = fs.readFileSync('assets/app.js','utf8');
function load(page, search='') {
  const {document,window} = parseHTML(fs.readFileSync(page,'utf8'));
  // linkedom does not implement native select.value / selectedIndex setters.
  for (const select of document.querySelectorAll('select')) {
    Object.defineProperty(select,'selectedIndex',{get(){return [...this.options].findIndex(o=>o.hasAttribute('selected'))},set(i){[...this.options].forEach((o,n)=>o.toggleAttribute('selected',n===i))}});
    Object.defineProperty(select,'value',{get(){return this.options[this.selectedIndex < 0 ? 0 : this.selectedIndex]?.textContent || ''},set(v){this.selectedIndex=[...this.options].findIndex(o=>o.textContent===v)}});
  }
  const location = {search,href:page};
  const storage = new Map();
  const opened=[];
  const context = {document,window:{open(...args){opened.push(args)}},location,Date,URLSearchParams,encodeURIComponent,localStorage:{getItem(k){return storage.get(k)},setItem(k,v){storage.set(k,v)}}};
  vm.runInNewContext(script,context);
  return {document,window,location,opened,click(selector){const el=document.querySelector(selector);assert(el,selector);el.dispatchEvent(new window.Event('click',{bubbles:true}))}};
}
for(const page of pages){
 const app=load(page),d=app.document;
 assert.equal(d.querySelectorAll('main .page-content').length,1,page);
 assert.equal(d.querySelectorAll('.view').length,0);
 assert.equal(d.querySelectorAll('#nav [aria-current="page"]').length,1);
 assert.equal(d.querySelector('#nav [aria-current="page"]').getAttribute('href'),page);
 assert(!/SGD|MYR/.test(d.querySelector('footer').textContent));
 const ids=[...d.querySelectorAll('[id]')].map(e=>e.id);assert.equal(ids.length,new Set(ids).size);
 for(const a of d.querySelectorAll('a[href]')){
  const href=a.getAttribute('href');if(/^(https?:|mailto:|tel:|#)/.test(href))continue;
  assert(fs.existsSync(href.split(/[?#]/)[0]),`${page}: ${href}`);
 }
 app.click('[data-l="id"]');assert.equal(d.documentElement.lang,'id');
 assert.equal(d.querySelector('#footer-navigation').textContent,'Navigasi');
 assert(d.querySelector('.footer-contact-label svg'));
 app.click('#burger');assert.equal(d.querySelector('#burger').getAttribute('aria-expanded'),'true');
 app.click('#burger');assert.equal(d.querySelector('#burger').getAttribute('aria-expanded'),'false');
}
const fleet=load('armada.html');
assert.equal(fleet.document.querySelectorAll('#fleet .fleet-card').length,20);
const fleetImages=[...fleet.document.querySelectorAll('#fleet .fleet-image img')];
assert.equal(fleetImages.length,20);
assert.equal(new Set(fleetImages.map(img=>img.getAttribute('src'))).size,20);
for(const img of fleetImages){
 const data=fs.readFileSync(img.getAttribute('src'));
 assert.equal(data.toString('hex',0,8),'89504e470d0a1a0a');
 assert.equal(data.readUInt32BE(16),350);
 assert.equal(data.readUInt32BE(20),230);
 assert(img.getAttribute('src').startsWith('armada_image/'));
 assert.equal(img.getAttribute('alt'),img.closest('.fleet-card').querySelector('h3').textContent);
}
fleet.click('[data-cat="SUV"]');assert.equal(fleet.document.querySelectorAll('#fleet .fleet-card').length,5);
fleet.click('[data-cat="all"]');fleet.click('[data-mode="self"]');fleet.click('[data-car="Toyota New Alphard"]');
assert(fleet.location.href.includes('service=0'));
const booking=load('booking.html','?car=Toyota+Innova+Reborn&service=1');
assert.equal(booking.document.querySelector('#fcar').value,'Toyota Innova Reborn');assert.equal(booking.document.querySelector('#fs').selectedIndex,1);
booking.click('[data-l="id"]');assert.equal(booking.document.querySelector('#fcar').value,'Toyota Innova Reborn');
const form=booking.document.querySelector('#form');form.reportValidity=()=>true;
form.dispatchEvent(new booking.window.Event('submit',{bubbles:true,cancelable:true}));
assert.equal(booking.opened.length,1);assert(booking.opened[0][0].startsWith('https://wa.me/6588564049?text='));
assert(decodeURIComponent(booking.opened[0][0]).includes('Toyota Innova Reborn'));
const blog=load('blog.html');
const articleLinks=[...blog.document.querySelectorAll('[data-blog]')];
assert.equal(articleLinks.length,4);
assert.equal(new Set(articleLinks.map(a=>a.getAttribute('href'))).size,4);
for(const link of articleLinks){
 const article=load(link.getAttribute('href')),d=article.document;
 assert.equal(d.querySelector('#article-title').textContent,link.closest('.blog-card').querySelector('h2').textContent);
 assert(d.querySelector('#article-body').textContent.length>100);
 assert.equal(d.querySelectorAll('#article-related a').length,3);
 assert.equal(d.querySelector('#article-back').getAttribute('href'),'blog.html');
 article.click('[data-l="id"]');
 assert.equal(d.documentElement.lang,'id');
 assert.equal(d.querySelector('#article-back').textContent,'← Kembali ke Blog');
 assert(d.querySelector('#article-title').textContent.length>10);
 for(const a of d.querySelectorAll('#article-related a'))assert(fs.existsSync(a.getAttribute('href')));
}
assert.equal(load('index.html').document.querySelectorAll('#featured .fleet-card').length,4);
const faq=load('faq.html');
assert.equal(faq.document.querySelectorAll('#faqs details').length,18);
assert.equal(faq.document.querySelectorAll('#faq-topics a').length,5);
assert(faq.document.querySelector('#faq-3').textContent.includes('10%'));
assert(faq.document.querySelector('#faq-18').textContent.includes('24 hours'));
faq.document.querySelector('#faq-6').setAttribute('open','');
faq.click('[data-l="id"]');
assert.equal(faq.document.querySelectorAll('#faqs details').length,18);
assert(faq.document.querySelector('#faq-6').hasAttribute('open'));
assert(faq.document.querySelector('#faq-6').textContent.includes('fotokopi/foto'));
assert(faq.document.querySelector('#faq-18').textContent.includes('24 jam'));
for(const link of faq.document.querySelectorAll('#faq-topics a'))assert(faq.document.querySelector(link.getAttribute('href')));
assert.equal(faq.document.querySelector('#faq-16 a').getAttribute('href'),'booking.html');
assert(!/\*\*|`/.test(faq.document.querySelector('#faqs').textContent));
console.log('PASS: all seven pages initialize; navigation targets, translations, SVG icons, mobile menu, fleet filters, booking transfer, WhatsApp payload and four bilingual article pages verified.');

const tours=load('armada.html');
const tourLinks=[...tours.document.querySelectorAll('#tours a.tour-card')];
assert.equal(tourLinks.length,4);
for(const [i,link] of tourLinks.entries()){
 const tour=load(link.getAttribute('href')),d=tour.document;
 assert.equal(d.querySelector('#article-title').textContent,link.querySelector('h3').textContent);
 assert.equal(d.querySelectorAll('.tour-destinations li').length,i===3?5:6);
 assert(fs.existsSync(d.querySelector('.tour-poster img').getAttribute('src')));
 assert(!d.querySelector('#article-body').textContent.includes('RM'));
 assert.equal(d.querySelectorAll('#article-related a').length,3);
 assert(d.querySelector('.tour-budget').textContent.includes(['175','225','255','255'][i]));
 assert(decodeURIComponent(d.querySelector('#tour-whatsapp').getAttribute('href')).includes(d.querySelector('#article-title').textContent));
 tour.click('[data-l="id"]');
 assert(d.querySelector('.tour-duration').textContent.includes(['2 hari 1 malam','3 hari 2 malam','4 hari 3 malam','4 hari 3 malam'][i]));
 assert.equal(d.querySelector('.tour-budget').textContent,'SGD '+[175,225,255,255][i]+' /pax');
 assert(decodeURIComponent(d.querySelector('#tour-whatsapp').getAttribute('href')).includes('SGD '+[175,225,255,255][i]));
 assert.equal(d.querySelector('#article-back').getAttribute('href'),'armada.html#tours');
 for(const a of d.querySelectorAll('#article-related a'))assert(fs.existsSync(a.getAttribute('href')));
}
console.log('PASS: four tour posters, confirmed SGD starting prices, durations, destinations and bilingual booking links verified.');

for(const page of [...pages,...tourLinks.map(a=>a.getAttribute('href')),...articleLinks.map(a=>a.getAttribute('href'))]){
 const app=load(page),d=app.document;
 assert(d.querySelector('#services-menu').hidden);
 app.click('#services-toggle');
 assert.equal(d.querySelector('#services-toggle').getAttribute('aria-expanded'),'true');
 assert(!d.querySelector('#services-menu').hidden);
 const links=[...d.querySelectorAll('#services-menu a')];
 assert.equal(links.length,3);
 for(const a of links)assert(fleet.document.querySelector('#'+a.getAttribute('href').split('#')[1]));
 app.click('[data-l="id"]');
 assert(d.querySelector('#services-menu').hidden);
 assert.equal(d.querySelector('[data-i18n="nav_tours"]').textContent,'Paket Tour Batam');
 app.click('#services-toggle');app.click('#services-menu a');
 assert(d.querySelector('#services-menu').hidden);
 assert.equal(d.querySelector('#burger').getAttribute('aria-expanded'),'false');
}
console.log('PASS: service dropdown toggles, translated labels and section links verified on all pages.');

const catalog=load('armada.html');
const visibleFleet=()=>catalog.document.querySelectorAll('#fleet .fleet-card:not([hidden])').length;
assert.equal(visibleFleet(),4);
catalog.click('#fleet-toggle');assert.equal(visibleFleet(),20);
assert.equal(catalog.document.querySelector('#fleet-toggle').getAttribute('aria-expanded'),'true');
catalog.click('#fleet-toggle');assert.equal(visibleFleet(),4);
catalog.click('[data-cat="SUV"]');assert.equal(visibleFleet(),4);
catalog.click('#fleet-toggle');assert.equal(visibleFleet(),5);
catalog.click('[data-l="id"]');assert.equal(visibleFleet(),5);
assert.equal(catalog.document.querySelector('#fleet-toggle').textContent,'Tampilkan lebih sedikit');
for(const page of ['index.html','armada.html']){
 const app=load(page),d=app.document;
 assert.equal(d.querySelectorAll('.golf-package-card').length,1);
 const img=d.querySelector('#golf-slide-image');
 assert(img.getAttribute('src').endsWith('golf-tour-castello-travel-1.jpg'));
 app.click('[data-golf-step="1"]');
 assert(img.getAttribute('src').endsWith('golf-tour-castello-travel-2.jpg'));
 assert(fs.existsSync(img.getAttribute('src')));
 app.click('[data-golf-step="1"]');
 assert(img.getAttribute('src').endsWith('golf-tour-castello-travel-1.jpg'));
 app.click('[data-golf-step="-1"]');
 assert.equal(d.querySelector('#golf-slide-status').textContent,'2 / 2');
 app.click('[data-l="id"]');
 assert.equal(d.querySelector('#golf-slide-status').textContent,'2 / 2');
 const start=new app.window.Event('touchstart',{bubbles:true});
 start.touches=[{clientX:200,clientY:100}];
 d.querySelector('.golf-slide-frame').dispatchEvent(start);
 const end=new app.window.Event('touchend',{bubbles:true});
 end.changedTouches=[{clientX:100,clientY:110}];
 d.querySelector('.golf-slide-frame').dispatchEvent(end);
 assert.equal(d.querySelector('#golf-slide-status').textContent,'1 / 2');
 if(page==='index.html'){
  assert.equal(d.querySelectorAll('#tours .tour-card').length,4);
  assert.equal(d.querySelectorAll('.testimonial').length,0);
 }
}
console.log('PASS: fleet expansion and category filters; golf slider controls, swipe and home package display.');
