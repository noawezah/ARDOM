// Serve only the static preview, with the same headers and clean paths as vercel.json.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const config = require('./vercel/vercel.json');
const root = path.join(__dirname, 'vercel/public');
const headers = Object.fromEntries(config.headers[0].headers.map(h=>[h.key,h.value]));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};
const port = 3086;
http.createServer((req,res)=>{
  const reply=(status,text='')=>{res.writeHead(status,headers);res.end(text);};
  if(!['GET','HEAD'].includes(req.method)) return reply(405);
  const route=req.url.split('?')[0].replace(/\/+$/,'') || '/';
  if(!/^\/[a-zA-Z0-9._/-]*$/.test(route) || route.includes('..'))return reply(404);
  const redirect=config.redirects.find(item=>item.source===route);
  if(redirect){res.writeHead(308,{...headers,Location:redirect.destination});res.end();return;}
  const file=path.join(root,route==='/'?'index.html':route+(path.extname(route)?'':'.html'));
  const mime=types[path.extname(file)];
  if(!mime || !fs.existsSync(file) || !fs.statSync(file).isFile())return reply(404,'Pagina nu a fost găsită.');
  res.writeHead(200,{...headers,'Content-Type':mime,'Content-Length':fs.statSync(file).size});
  if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('ARDOM · http://127.0.0.1:'+port));
