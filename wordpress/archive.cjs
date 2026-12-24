// Preserve only the public archive links already present in the approved redesign.
const fs=require('node:fs/promises');
const {execFileSync}=require('node:child_process');
const path=require('node:path');
const files=require('../migration/lib/archive.json').find(r=>r.n===14).files;
const dest=path.join(__dirname,'dist','archive');
(async()=>{
  if(files.length!==13) throw Error('Review the archive selection before replacing the package.');
  for(const file of files){
    const u=new URL(file.href);
    const filePath=decodeURIComponent(u.pathname).slice(1);
    if(u.origin!=='https://ardom.ro'||!/^sites\/default\/files\/[0-9-]+\/[^/\\:]+\.pdf$/i.test(filePath))throw Error('Check document address');
    const r=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(60000)});
    if(!r.ok)throw Error('HTTP '+r.status);
    const bytes=Buffer.from(await r.arrayBuffer());
    if(!bytes.toString('ascii',0,5).startsWith('%PDF-')||!bytes.subarray(-4096).includes('%%EOF'))throw Error('Incomplete PDF');
    const out=path.join(dest,filePath);
    await fs.mkdir(path.dirname(out),{recursive:true});
    await fs.writeFile(out,bytes);
    console.log(file.title,bytes.length);
  }
  execFileSync('python',['-m','zipfile','-c',path.join(__dirname,'ardom-arhiva.zip'),'sites'],{cwd:dest});
})()
