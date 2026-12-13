const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const sharp = require('sharp');
const {parseHTML} = require('linkedom');
const origin = new URL(process.env.SITE_URL || 'https://castellotravel.com');
if (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.search || origin.hash) throw Error('SITE_URL must be an HTTPS origin');
const base = origin.origin;
const pages = fs.readdirSync('.').filter(f => /^[a-z0-9-]+\.html$/.test(f));
const route = f => f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, '');
const descriptions = {
 'index.html':'Batam car rental, private drivers, ferry pickups, private tours and golf packages with Castello Travel. Plan your trip from Singapore or Malaysia.',
 'tentang.html':'Meet Castello Travel & Transport, your Batam team for car rental, private drivers, ferry pickups and tailor-made tours for visitors and groups.',
 'armada.html':'Explore 20 rental vehicles in Batam, from city cars to premium MPVs and buses. Compare self-drive, driver services, private tours and golf packages.',
 'testimoni.html':'Read customer testimonials about Castello Travel & Transport car rental, private drivers and trips in Batam. Contact our team to plan your visit.',
 'blog.html':'Plan your Batam trip with Castello travel guides: car rental, Singapore ferry connections, places to visit, shopping and food.',
 'faq.html':'Find answers about Batam car rental, deposits, drivers, ferry pickups and booking with Castello Travel & Transport.',
 'booking.html':'Book Batam car rental, a private driver, ferry pickup or tour with Castello Travel & Transport. Send your travel dates and vehicle choice by WhatsApp.'
};
const titles = {'index.html':'Batam Car Rental & Private Tours | Castello Travel','tentang.html':'About Castello Travel & Transport | Batam','armada.html':'Batam Car Rental, Fleet & Tours | Castello Travel','testimoni.html':'Customer Testimonials | Castello Travel','booking.html':'Book Batam Transport & Tours | Castello Travel'};
function render(html, script) {
 const {document} = parseHTML(html);
 for (const select of document.querySelectorAll('select')) {
  Object.defineProperty(select,'selectedIndex',{get(){return [...this.options].findIndex(o=>o.hasAttribute('selected'))},set(i){[...this.options].forEach((o,n)=>o.toggleAttribute('selected',n===i))}});
  Object.defineProperty(select,'value',{get(){return this.options[Math.max(0,this.selectedIndex)]?.textContent||''},set(v){this.selectedIndex=[...this.options].findIndex(o=>o.textContent===v)}});
 }
 vm.runInNewContext(script,{document,window:{},location:{search:''},Date,URLSearchParams,encodeURIComponent,localStorage:{getItem(){return null}}});
 // Date-dependent booking validation belongs to the visitor's browser.
 document.querySelector('#fd')?.removeAttribute('min');
 return document;
}
async function main(){
 fs.rmSync('dist',{recursive:true,force:true}); fs.mkdirSync('dist/assets',{recursive:true});
 const map = new Map(), sizes = [];
 const walk = dir => fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(`${dir}/${e.name}`):[`${dir}/${e.name}`]);
 for(const file of ['assets','logo','armada_image'].flatMap(walk).filter(f=>/\.(png|jpg|webp)$/i.test(f))){
  const poster=file.includes('/tours/');
  const buffer=await sharp(file).rotate().resize({width:poster?1600:file.includes('herro')?1920:800,withoutEnlargement:true}).webp({quality:poster?90:84,effort:6}).toBuffer();
  const hash=crypto.createHash('sha256').update(buffer).digest('hex').slice(0,10);
  const output=`assets/${path.parse(file).name}.${hash}.webp`;
  fs.writeFileSync(`dist/${output}`,buffer); map.set(file,output);
  sizes.push({file,before:fs.statSync(file).size,after:buffer.length});
 }
 const replaceImages = text => {for(const [from,to] of map)text=text.split(from).join(to);return text;};
 const normalizeLinks = text => text.replace(/\b(?:index|tentang|armada|testimoni|blog(?:-[a-z-]+)?|faq|booking|tour-[a-z0-9-]+)\.html\b/g,route);
 const sourceScript=fs.readFileSync('assets/app.js','utf8');
 const writeAsset=(name,text)=>{const hash=crypto.createHash('sha256').update(text).digest('hex').slice(0,10);const file=`assets/${name.replace('.',`.${hash}.`)}`;fs.writeFileSync(`dist/${file}`,text);return file;};
 const script=normalizeLinks(replaceImages(sourceScript));
 const js=writeAsset('app.js',script);
 const css=writeAsset('styles.css',replaceImages(fs.readFileSync('assets/styles.css','utf8')).replace(/\?v=[a-f0-9]+/g,''));
 for(const page of pages){
  const document=render(fs.readFileSync(page,'utf8'),sourceScript);
  document.documentElement.setAttribute('data-prerendered','');
  document.querySelector('link[rel="icon"]').setAttribute('type','image/webp');
  if(titles[page])document.title=titles[page];
  const meta=(name,content,property=false)=>{const el=document.createElement('meta');el.setAttribute(property?'property':'name',name);el.setAttribute('content',content);document.head.appendChild(el);};
  const desc=descriptions[page]||document.querySelector('meta[name="description"]').content;
  document.querySelector('meta[name="description"]').setAttribute('content',desc);
  const shareImage=map.get(document.querySelector('.tour-poster img')?.getAttribute('src')||'assets/herro-banner-1.png');
  const url=base+route(page), canonical=document.createElement('link');canonical.rel='canonical';canonical.href=url;document.head.appendChild(canonical);
  meta('robots','index, follow, max-image-preview:large');
  meta('og:type',page.startsWith('blog-')?'article':'website',true);meta('og:site_name','Castello Travel & Transport',true);
  meta('og:title',document.title,true);meta('og:description',desc,true);meta('og:url',url,true);
  meta('og:image',base+'/'+shareImage,true);meta('og:locale','en_US',true);
  meta('twitter:card','summary_large_image');meta('twitter:title',document.title);meta('twitter:description',desc);meta('twitter:image',base+'/'+shareImage);
  const schema=document.createElement('script');schema.type='application/ld+json';
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'TravelAgency','@id':base+'/#business',name:'Castello Travel & Transport',url:base+'/',telephone:'+6588564049',email:'Travelcastello@gmail.com',logo:base+'/'+map.get('logo/logo-navbar-web-castello-travel.png'),areaServed:{'@type':'Place',name:'Batam, Indonesia'}});
  document.head.appendChild(schema);
  for(const a of document.querySelectorAll('[data-blog]'))a.setAttribute('aria-label',a.textContent+': '+a.closest('.blog-card').querySelector('h2').textContent);
  for(const img of document.querySelectorAll('img')){img.setAttribute('decoding','async');if(img.closest('footer'))img.setAttribute('loading','lazy');}
  if(page==='index.html')for(const [file,media] of [['assets/mobile-herro-banner.png','(max-width: 600px)'],['assets/herro-banner-1.png','(min-width: 601px)']]){const el=document.createElement('link');el.rel='preload';el.setAttribute('as','image');el.href=map.get(file);el.setAttribute('media',media);el.setAttribute('fetchpriority','high');document.head.appendChild(el);}
  let html=normalizeLinks(replaceImages(document.toString())).replace('assets/styles.css',css).replace('assets/app.js',js);
  fs.writeFileSync(`dist/${page}`,html);
 }
 fs.writeFileSync('dist/404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Castello Travel</title><main><h1>Page not found</h1><p>The address may have changed.</p><a href="/">Return to Castello Travel</a></main></html>');
 // Keep legacy hash bookmarks working; this utility page is never indexed.
 const legacy=fs.readdirSync('.').find(f=>f.startsWith('Castello ')&&f.endsWith('.html'));
 fs.writeFileSync(`dist/${legacy}`,normalizeLinks(fs.readFileSync(legacy,'utf8')).replace('</head>','<meta name="robots" content="noindex"></head>'));
 fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
 fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(f=>`  <url><loc>${base}${route(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
 fs.writeFileSync('dist/_redirects',`https://www.${origin.hostname}/* ${base}/:splat 301\n/index / 301\n/tour-batam-bintan-3d2n /tour-bintan-4d3n 301\n/tour-batam-bintan-3d2n.html /tour-bintan-4d3n 301\n`);
 fs.writeFileSync('dist/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n');
 fs.writeFileSync('image-report.json',JSON.stringify(sizes,null,2)+'\n');
 console.log(`Built ${pages.length} prerendered pages for ${base}. Images: ${sizes.reduce((n,s)=>n+s.before,0)} → ${sizes.reduce((n,s)=>n+s.after,0)} bytes.`);
}
main().catch(e=>{console.error(e);process.exitCode=1});
