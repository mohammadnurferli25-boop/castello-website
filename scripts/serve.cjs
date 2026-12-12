// Local preview of Cloudflare Pages extensionless routes, not a production server.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve('dist');
const zlib=require('node:zlib');
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');let pathname;
 try{pathname=decodeURIComponent(url.pathname)}catch{res.writeHead(400);return res.end()}
 if(pathname==='/index.html'||pathname==='/index'||pathname.endsWith('.html')&&pathname!=='/404.html'){
  res.writeHead(301,{Location:(pathname.startsWith('/index')?'/':pathname.slice(0,-5))+url.search});return res.end();
 }
 let file=path.resolve(root,'.'+pathname+(pathname==='/'?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 if(!path.extname(file))file+='.html';
 let status=200;
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){file=path.join(root,'404.html');status=404}
 const type={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain'}[path.extname(file)]||'application/octet-stream';
 const compressed=/text|xml/.test(type)&&/gzip/.test(req.headers['accept-encoding']||'');
 res.writeHead(status,{...(compressed?{'Content-Encoding':'gzip','Vary':'Accept-Encoding'}:{}),'Content-Type':type,'Cache-Control':pathname.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache'});const stream=fs.createReadStream(file);(compressed?stream.pipe(zlib.createGzip()):stream).pipe(res);
}).listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Preview server ready'));
