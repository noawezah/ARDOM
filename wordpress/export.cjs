// Public, signed-out snapshot for the Vercel preview. Never ship PHP, credentials or admin pages.
const fs=require('node:fs');
const path=require('node:path');
const {parse}=require(require.resolve('node-html-parser',{paths:[__dirname+'/../migration']}));
const {execFileSync}=require('node:child_process');
const origin = new URL(process.argv[2]||'http://127.0.0.1:9468').origin;
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin))throw Error('Use a local WordPress preview.');
const theme=path.join(__dirname,'dist/ardom');
const dest=path.join(__dirname,'vercel');
const pub=path.join(dest,'public');
const {pages,aliases}=JSON.parse(fs.readFileSync(path.join(theme,'content.php'),'utf8').split('\n')[3]);
const brief='/files/assets/output/pdf/ARDOM-Centru-de-zi-Respiro.pdf';
const headers={
  'X-Robots-Tag':'noindex, nofollow', 'X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy':"default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; frame-src 'none'; form-action 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'"
};
const config={framework:null,outputDirectory:'public',cleanUrls:true,trailingSlash:false,
  headers:[{source:'/(.*)',headers:Object.entries(headers).map(([key,value])=>({key,value}))}],
  redirects:Object.entries({...aliases,'/output/pdf/ARDOM-Grow-Together.pdf':brief,'/output/pdf/ARDOM-Centru-de-zi-Respiro.pdf':brief})
    .map(([source,destination])=>({source,destination,permanent:true}))};
function save(file,content) {
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,content);
}
async function render(route){
  const cache=path.join(__dirname,'dist/snapshot',route==='/'?'index.html':route+'.html');
  if(!process.argv.includes('--reuse')||!fs.existsSync(cache)){
    const res=await fetch(origin+route,{redirect:'error',signal:AbortSignal.timeout(150000)});
    if(!res.ok)throw Error(route+' '+res.status);
    save(cache,await res.text());
  }
  const doc=parse(fs.readFileSync(cache,'utf8'));
  if(doc.querySelector('body')?.getAttribute('data-route')!==route||doc.querySelector('#wpadminbar'))throw Error('Unexpected page '+route);
  doc.querySelectorAll('head link:not([rel=stylesheet]):not([rel=icon]),meta[name=robots],head style').forEach(n=>n.remove());
  doc.querySelector('head').insertAdjacentHTML('beforeend','<meta name="robots" content="noindex,nofollow">');
  if(route==='/search/node'){
    for(const link of doc.querySelectorAll('a[data-search]')){
      const target = new URL(link.getAttribute('href'),origin);
      if(target.origin!==origin || !Object.hasOwn(pages,target.pathname)) link.remove();
    }
    doc.querySelector('main [role=status]').textContent=doc.querySelectorAll('a[data-search]').length+' pagini';
  }
  // The host and the authentication surface differ between preview and production.
  if(route==='/confidentialitate'){
    for(const p of doc.querySelectorAll('main p')){
      if(p.text.includes('Această informare descrie paginile publice'))p.innerHTML='Această previzualizare este găzduită pe Vercel. Site-ul public <a href="https://ardom.ro/" rel="noreferrer">ardom.ro</a> are propria informare.';
      if(p.text.includes('Poți solicita la')&&p.text.includes('Spațiului Economic European'))p.innerHTML='Furnizorul de găzduire Vercel poate prelucra date tehnice în afara Spațiului Economic European, inclusiv în SUA. Consultă <a href="https://vercel.com/legal/privacy-notice" rel="noreferrer">informarea Vercel</a>. Poți cere la <a href="mailto:contact@ardom.ro">contact@ardom.ro</a> detalii despre destinații și garanțiile aplicabile. <a href="/cookies">Cum funcționează cookie-urile</a>.';
    }
  }
  if(route==='/cookies'){
    const heading=doc.querySelectorAll('h2').find(h=>h.text==='Autentificarea în WordPress');
    if(heading){heading.nextElementSibling.remove();heading.remove();}
  }
  const html=doc.toString().replaceAll(origin+'/wp-content/themes/ardom/', '/files/').replaceAll(origin+'/','/');
  if(/127\.0\.0\.1|localhost:|\/wp-admin|\/wp-json|wp-content\/|<iframe|_wpnonce|Verificare locală ARDOM/i.test(html))throw Error('Check portability of '+route);
  const file=path.join(pub,route==='/'?'index.html':route+'.html');
  save(file,html);
  console.log(route,html.length);
}
(async()=>{
  for(const name of ['assets','site.js','style.css'])fs.cpSync(path.join(theme,name),path.join(pub,'files',name),{recursive:true});
  save(path.join(dest,'vercel.json'),JSON.stringify(config,null,2)+'\n');
  save(path.resolve(__dirname,'../vercel.json'), JSON.stringify({...config,buildCommand:'',installCommand:'',outputDirectory:'wordpress/vercel/public'},null,2)+'\n');
  for(const route of Object.keys(pages))await render(route);
  const stop=fs.readFileSync(path.join(pub,'proiecte/stop-violentei.html'),'utf8');
  if((stop.match(/\/files\/assets\/archive\/ardom-/g)||[]).length!==13)throw Error('Check document links');
  const docs = {};
  for(const route of Object.keys(pages)){
    const file=path.join(pub,route==='/'?'index.html':route+'.html');
    docs[route]=parse(fs.readFileSync(file,'utf8'));
  }
  let links=0;
  for (const [page,doc] of Object.entries(docs)) {
    for(const el of doc.querySelectorAll('a[href],img[src],link[href],script[src]')){
      const url=new URL(el.getAttribute('href')||el.getAttribute('src'),origin+page);
      if(url.origin!==origin) continue;
      links++;
      if(Object.hasOwn(docs,url.pathname)){
        if(url.hash&&!docs[url.pathname].querySelector(url.hash))throw Error('Missing anchor '+url);
      }else if(!fs.existsSync(path.join(pub,url.pathname)))throw Error('Broken link on '+page+' to '+url);
    }
  }
  console.log(links,'internal links and resources checked');
  execFileSync('python',['-m','zipfile','-c',path.join(__dirname,'ardom-vercel.zip'),'public','vercel.json'],{cwd:dest});
})()
