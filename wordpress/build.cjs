// One-time migration compiler. Nothing in the resulting theme requires Next or Node.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parse } = require(require.resolve('node-html-parser',{paths:[__dirname+'/../migration']}));
const ts = require(require.resolve('typescript',{paths:[__dirname+'/../migration']}));
const root = path.resolve(__dirname, '../migration');
process.chdir(root);
const out = path.join(__dirname, 'dist/ardom');
const read = file => fs.readFileSync(file, 'utf8');
const write = (file, data) => fs.writeFileSync(path.join(out, file), data);
const copy = (src, dest) => fs.cpSync(src, path.join(out, dest), {recursive:true});
const records = require('../migration/lib/archive.json');
const { projects } = (() => {
  const dst = {};
  const code = ts.transpileModule(read('lib/projects.ts'), {compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022}}).outputText;
  new Function('exports', code)(dst);
  return dst;
})();
const paths = ['/', ...records.map(r => r.path), ...Object.keys(projects).map(p=>'/proiecte/'+p),
  '/form/contact','/search/node','/confidentialitate','/cookies','/termeni','/donatii','/sistem'];
const special = {'/':'acasa','/form/contact':'contact','/search/node':'cautare','/node/1':'reglementarea-pro-bono','/node/13':'asistenta-pro-bono'};
const aliases = {'/acasa':'/', '/node/15':'/', '/node/16':'/proiecte/grow-together',
  '/node/17':'/proiecte/create-and-belong', '/node/18':'/confidentialitate', '/node':'/proiecte',
  '/violenta-domestica':'/combatere-violenta-domestica', '/contact':'/form/contact'};
for (const r of records) if (r.path !== '/node/'+r.n) aliases['/node/'+r.n] = r.path;
const pages = {}, templates = {};
const documents = {};
fs.mkdirSync(out, {recursive:true});
copy('../wordpress/theme','.');
for (const [i, file] of records.find(r=>r.n===14).files.entries()) {
  const src=decodeURIComponent(new URL(file.href).pathname);
  const target='/archive/ardom-'+String(i+1).padStart(2,'0')+'.pdf';
  copy('../wordpress/dist/archive'+src,'assets'+target);
  documents[src]=target;
}
copy('public','assets');
copy('app/icon.svg','assets/icon.svg');
for (const face of ['nunito','manrope']) copy('node_modules/@fontsource-variable/'+face+'/LICENSE','assets/'+face+'-LICENSE.txt');
const app = '.next/server/app';
const home = parse(read(app+'/index.html'));
const css = home.querySelectorAll('link[rel=stylesheet]').map(l=>read('.next/'+l.getAttribute('href').replace('/_next/',''))).join('\n');
write('assets/site.css',css.replaceAll('../media/','fonts/').replaceAll('url(/','url('));
for (const [,font] of css.matchAll(/\.\.\/media\/([\w.-]+\.woff2)/g)) copy('.next/static/media/'+font,'assets/fonts/'+font);

function prep(el) {
  el.querySelectorAll('script,link,template').forEach(n=>n.remove());
  el.querySelectorAll('img').forEach(img=>{
    let src = img.getAttribute('src');
    if(src.startsWith('/_next/image')) src = new URL(src,'https://local.invalid').searchParams.get('url');
    if(!fs.existsSync('public'+src)) throw Error(src);
    for(const a of ['data-nimg','srcSet','srcset','sizes']) img.removeAttribute(a);
    img.setAttribute('src','{{assets}}'+src);
  });
  el.querySelectorAll('a[href]').forEach(a=>{
    const url=a.getAttribute('href');
    if(url.startsWith('/')) a.setAttribute('href',(url.startsWith('/output/')?'{{assets}}':'{{home}}')+url);
  });
  el.querySelectorAll('[aria-haspopup=dialog]').forEach(b=>b.setAttribute('data-kind',b.querySelector('.lucide-heart')?'person':'company'));
  return el;
}
const tidy = s=>s.replace(/<!--.*?-->/gs,'').replace(/\sdata-nextjs-[^= ]+="[^"]*"/g,'');
const header = prep(home.querySelector('header'));
const arrow = home.querySelector('footer .email svg').outerHTML;
const link = (url,text)=>'<a href="{{home}}'+url+'">'+text+arrow+'</a>';
const upcoming = Object.values(projects).map(p=>link('/proiecte/'+p.id,p.name)).join('');
const headLinks = header.querySelectorAll('.desktop-nav > a').map(a=>a.outerHTML);
headLinks.splice(2,0,link('/proiecte','Proiecte'));
const phone=header.querySelector('.menu-toggle');
phone.setAttribute('aria-controls','phone-menu');
const toggle=header.querySelector('.desktop-nav button');
toggle.setAttribute('aria-controls','projects-panel');
toggle.insertAdjacentHTML('afterend','<div class="foldout" id="projects-panel" hidden><div class="shell split"><div><p class="eyebrow">Proiecte în pregătire</p>'+upcoming+'</div><div><p class="eyebrow">Activitatea ARDOM</p>'+link('/proiecte/stop-violentei','STOP VIOLENȚEI')+link('/proiecte','Toate proiectele')+'</div></div></div>');
header.insertAdjacentHTML('beforeend','<nav id="phone-menu" class="foldout" hidden aria-label="Navigare mobilă"><div class="shell">'+headLinks.slice(0,-1).join('')+link('/search/node','Caută în site')+'<p class="eyebrow">Proiecte în pregătire</p>'+upcoming+'</div></nav>');
const chrome={header:tidy(header.outerHTML), footer:tidy(prep(home.querySelector('footer')).outerHTML),dialog:tidy(prep(home.querySelector('dialog')).outerHTML)};
const names={h1:'Titlu',h2:'Titlu de secțiune',h3:'Subtitlu',summary:'Întrebare / activitate',a:'Textul legăturii',small:'Descriere',blockquote:'Citat',b:'Etichetă',li:'Listă'};
function section(el,key,route) {
  const values=[], fields=[];
  const field=(label,value,type='text')=>{
    fields.push({label,type});
    return '{{'+(values.push(value)-1)+'}}';
  };
  const walk = n=>{
    if(n.nodeType===3){
      const value=n.text.trim();
      if(!value || !/[\p{L}\d]/u.test(value))return;
      const parent=n.parentNode;
      const label=names[parent.localName] || (parent.classList?.contains('eyebrow')?'Supratitlu':'Text');
      n.rawText=n.rawText.match(/^\s*/)[0]+field(label,value)+n.rawText.match(/\s*$/)[0];
      return;
    }
    if(!n.localName || ['svg','button','fieldset','select','style'].includes(n.localName))return;
    if(n.matches('.gallery-bar,.sr-only,.palette,.grid-demo,[role=status]'))return;
    if(n.localName==='img' && n.getAttribute('alt') && !n.matches('.mark')){
      n.setAttribute('src',field('Fotografie',n.getAttribute('src').replace('{{assets}}',''),'image'));
      n.setAttribute('alt',field('Descrierea imaginii',n.getAttribute('alt')));
    }
    if(n.localName==='a' && /^https:/.test(n.getAttribute('href')))n.setAttribute('href',field('Destinație',n.getAttribute('href'),'url'));
    for (const c of n.childNodes)walk(c);
  };
  const title=el.querySelector('h1,h2,blockquote')?.text.trim().slice(0,82) || el.querySelector('.eyebrow')?.text || 'Secțiune';
  if(route!=='/search/node')walk(el);
  templates[key]={fields,html:tidy(el.outerHTML),title};
  return {layout:key,values};
}
for(const route of paths.sort((a,b)=>a.split('/').length-b.split('/').length)){
  const doc = parse(tidy(read(app+(route==='/'?'/index':route)+'.html')));
  const main=prep(doc.querySelector('main'));
  if(route==='/confidentialitate'){
    for(const p of main.querySelectorAll('p')){
      if(p.text.includes('Această informare privește'))p.innerHTML='Această informare descrie paginile publice ale site-ului ARDOM. Zona de administrare WordPress este rezervată echipei.';
      if(p.text.includes('Găzduirea prin Vercel'))p.innerHTML='Poți solicita la <a href="mailto:contact@ardom.ro">contact@ardom.ro</a> detalii despre furnizori, eventuale transferuri în afara Spațiului Economic European și garanțiile aplicabile. <a href="{{home}}/cookies">Cum funcționează cookie-urile</a>.';
    }
  }
  if(route==='/cookies')main.querySelector('.prose')?.insertAdjacentHTML('beforeend','<h2>Autentificarea în WordPress</h2><p>Pagina de autentificare poate seta un cookie de test. Pentru membrii echipei care se autentifică, WordPress folosește cookie-uri pentru sesiune, securitate și preferințele interfeței de administrare.</p>');
  if(route==='/search/node')main.querySelector('.rows').innerHTML='{{results}}';
  const slug=special[route]||route.split('/').at(-1);
  const title=route==='/'?'Acasă':doc.querySelector('title').text.replace(/ · ARDOM$/,'');
  const sections=main.querySelector('.story')?.children || main.children;
  pages[route]={title,slug,description:doc.querySelector('meta[name=description]')?.getAttribute('content')||'',
    parent:special[route]?'':route.slice(0,route.lastIndexOf('/')),
    blocks:sections.map((el,i)=>section(el,slug+'-'+i,route))};
}
const compiled=JSON.stringify({pages,aliases,projects,templates,chrome,documents});
if(/\/_next\/|Vercel|<script\b|<iframe\b|Next\.js/i.test(compiled))throw Error('Non-portable markup: '+compiled.match(/.{0,30}(?:\/_next\/|Vercel|<script\b|<iframe\b|Next\.js).{0,52}/i));
write('content.php',"<?php\ndefined('ABSPATH') || exit;\nreturn <<<'ARDOM_DATA'\n"+compiled+"\nARDOM_DATA;\n");
const old=path.join(out,'content.json');
if(fs.existsSync(old))fs.unlinkSync(old);
execFileSync('python',['-m','zipfile','-c',path.join(__dirname,'ardom.zip'),'ardom'],{cwd:path.join(__dirname,'dist')});
console.log('ARDOM WordPress:',Object.keys(pages).length,'pages,',Object.keys(templates).length,'sections');
