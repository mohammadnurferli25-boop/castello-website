const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const {parseHTML}=require('linkedom');
const pages=fs.readdirSync('dist').filter(f=>/^[a-z0-9-]+\.html$/.test(f)&&f!=='404.html');
const titles=new Set(),descriptions=new Set();
const target=url=>{const p=url.split(/[?#]/)[0];return p==='/'?'dist/index.html':'dist/'+p.replace(/^\//,'')+(p&&!p.includes('.')?'.html':'')};
for(const file of pages){
 const {document,window}=parseHTML(fs.readFileSync('dist/'+file,'utf8'));
 assert.equal(document.querySelectorAll('h1').length,1,file);
 assert(document.querySelector('h1').textContent.trim(),file);
 assert(document.querySelector('main').textContent.trim().length>300,file);
 assert(!titles.has(document.title),file);titles.add(document.title);
 const desc=document.querySelector('meta[name="description"]').content;
 assert(desc&&!descriptions.has(desc),file);descriptions.add(desc);
 const canonical=document.querySelector('link[rel="canonical"]').href;
 assert(canonical.startsWith('https://')&&!canonical.endsWith('.html'),file);
 assert(fs.readFileSync('dist/sitemap.xml','utf8').includes(`<loc>${canonical}</loc>`),file);
 JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
 for(const el of document.querySelectorAll('img[src],script[src],link[href],a[href]')){
  const url=el.getAttribute('src')||el.getAttribute('href');
  if(/^(https?:|mailto:|tel:|#)/.test(url))continue;
  assert(fs.existsSync(target(url)),`${file}: missing ${url}`);
  if(el.tagName==='IMG'){assert(el.hasAttribute('alt'));assert(el.hasAttribute('width')&&el.hasAttribute('height'));}
 }
 for(const select of document.querySelectorAll('select')){
  Object.defineProperty(select,'selectedIndex',{get(){return [...this.options].findIndex(o=>o.hasAttribute('selected'))},set(i){[...this.options].forEach((o,n)=>o.toggleAttribute('selected',n===i))}});
  Object.defineProperty(select,'value',{get(){return this.options[Math.max(0,this.selectedIndex)]?.textContent||''},set(v){this.selectedIndex=[...this.options].findIndex(o=>o.textContent===v)}});
 }
 const script=fs.readFileSync(target(document.querySelector('script[src]').getAttribute('src')),'utf8');
 vm.runInNewContext(script,{document,window:{open(){}},location:{search:'?car=Toyota+Innova+Reborn&service=1'},Date,URLSearchParams,encodeURIComponent,localStorage:{getItem(){return null},setItem(){}}});
 document.querySelector('[data-l="id"]').dispatchEvent(new window.Event('click',{bubbles:true}));
 assert.equal(document.documentElement.lang,'id');
 for(const img of document.querySelectorAll('img'))assert(fs.existsSync(target(img.getAttribute('src'))),file);
 if(file==='booking.html')assert.equal(document.querySelector('#fcar').value,'Toyota Innova Reborn');
}
assert(fs.readFileSync('dist/404.html','utf8').includes('noindex'));
console.log(`PASS: ${pages.length} generated pages: static content, unique metadata, canonicals, sitemap, schema, local assets and translated runtime.`);
