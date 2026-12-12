import fs from 'node:fs';
import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
const chrome=await launch({chromeFlags:['--headless','--no-sandbox']});
const results=[];
try{
 for(const file of fs.readdirSync('dist').filter(f=>/^[a-z0-9-]+\.html$/.test(f)&&f!=='404.html'&&(!process.env.AUDIT_PAGES||process.env.AUDIT_PAGES.split(',').includes(f)))){
  const route=file==='index.html'?'/':'/'+file.replace('.html','');
  const {lhr}=await lighthouse('http://127.0.0.1:4174'+route,{port:chrome.port,onlyCategories:['seo','accessibility','best-practices'],logLevel:'error'});
  const result={page:route,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),failures:Object.values(lhr.audits).filter(v=>v.score!==null&&v.score<1&&v.details).map(v=>({id:v.id,title:v.title,items:v.details.items}))};
  results.push(result);console.log(route,JSON.stringify(result.scores));
 }
 const previous=process.env.AUDIT_PAGES&&fs.existsSync('audit-pages.json')?JSON.parse(fs.readFileSync('audit-pages.json','utf8')):[];
 fs.writeFileSync('audit-pages.json',JSON.stringify([...previous.filter(p=>!results.some(r=>r.page===p.page)),...results],null,2)+'\n');
}finally{await chrome.kill()}
