// Run against an imported local WordPress using a Playwright Chromium installation.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {pages}=JSON.parse(fs.readFileSync(__dirname+'/dist/ardom/content.php','utf8').split('\n')[3])
const base=process.argv[2]||'http://127.0.0.1:9468'
const errors=[],requests=new Set()
const priority=['/','/proiecte/create-and-belong','/proiecte/grow-together','/search/node','/form/contact','/sistem','/despre']
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const ctx=await b.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 const p=await ctx.newPage()
 p.setDefaultTimeout(9000)
 p.setDefaultNavigationTimeout(90000)
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
 p.on('pageerror',err=>errors.push(err.message))
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 p.on('request',req=>{if(!req.url().startsWith(base)&&!req.url().startsWith('data:'))requests.add(new URL(req.url()).origin);if((req.url()+req.postData()).includes('TEST123XZ'))errors.push('Form data sent')})
 for(const path of new Set(process.argv.length>3 ? process.argv.slice(3) : [...priority,...Object.keys(pages)])){
  try{
   const r=await p.goto(base+path,{waitUntil:'load'})
   console.log(path,r.status(),new Date().toISOString())
   assert.equal(r.status(),200,path)
   assert.equal(await p.locator('body').getAttribute('data-route'),path)
   assert.equal(r.headers()['referrer-policy'],'no-referrer')
   assert(r.headers()['content-security-policy']?.includes("frame-src 'none'"))
   assert.equal(await p.locator('iframe').count(),0)
   assert.equal(await p.locator('main h1:visible').count(),1)
   const visible=await p.locator('main').textContent()
   assert(!visible.includes('{{') && (!visible.includes('Vercel') || (path==='/confidentialitate' && base.endsWith(':3086'))) && !visible.includes('wp:ardom'))
   if(path==='/form/contact'){
    await p.locator('input[name=subject]').fill('TEST123XZ');await p.locator('textarea').first().fill('TEST123XZ')
    assert(await p.locator('form').evaluate(f=>f.checkValidity()))
    await p.locator('[type=reset]').click()
    assert.equal(await p.locator('textarea').first().inputValue(),'')
   }
   if(path==='/search/node'){
    const search=p.locator('input[type=search]')
    await search.fill('TEST123XZ')
    assert.equal(await p.locator('[data-search]:visible').count(),0)
    await search.fill('violentei')
    assert(await p.locator('[data-search]:visible').count()>0)
    await search.fill('')
   }
   if(path==='/sistem'){
    await p.getByText('Arată grila').click()
    assert.equal(await p.locator('.grid-lines i').count(),12)
    await p.getByText('Ascunde grila').click()
   }
   if(path==='/proiecte/stop-violentei'){
    const docs=await p.locator('main a[href*="/archive/ardom-"]').evaluateAll(anchors=>anchors.map(a=>a.href))
    assert.equal(new Set(docs).size,13)
    for (const pdf of docs) {
     assert(pdf.startsWith(base+'/'))
     const file=await ctx.request.get(pdf,{timeout:45000})
     assert.equal(file.status(),200)
     assert.equal((await file.body()).subarray(0,5).toString(),'%PDF-')
    }
   }
   if(path==='/'){
    await p.locator('.desktop-nav button').click()
    assert(await p.locator('#projects-panel').isVisible())
    await p.keyboard.press('Escape')
    await p.locator('.appeal button').first().click()
    assert.ok((await p.locator('dialog a.button').getAttribute('href')).startsWith('mailto:'))
    await p.locator('dialog select').nth(1).selectOption({index:1})
    assert(decodeURIComponent(await p.locator('dialog a.button').getAttribute('href')).includes('amenajarea'))
    await p.keyboard.press('Escape')
    await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
   }
   if(path.endsWith('belong')||path.endsWith('together')){
    await p.locator('.cover [data-kind=person]').click()
    assert.equal(await p.locator('dialog select').first().inputValue(),path.split('/').pop())
    assert(await p.locator('dialog .brief-link').isHidden())
    await p.keyboard.press('Escape')
    await p.locator('.gallery button').last().click()
    assert.equal(await p.locator('.slide').nth(1).getAttribute('aria-hidden'),'false')
    await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
   }
   for(const width of [1440,768,390,320]){
    await p.setViewportSize({width,height:900})
    await p.evaluate(()=>document.fonts.ready)
    if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.push([width,path,'overflow'])
    if(width===390 && path==='/'){
     await p.locator('.menu-toggle').click()
     assert(await p.locator('#phone-menu').isVisible())
     await p.keyboard.press('Escape')
    }
    if(process.env.ARDOM_SHOTS && [1440,390].includes(width) && priority.slice(0,3).includes(path)){
     await p.screenshot({path:process.env.ARDOM_SHOTS+'/'+(path.split('/').pop()||'home')+width+'.png'})
    }
   }
   await p.setViewportSize({width:1440,height:920})
   if(priority.includes(path)){
    await p.evaluate(require('axe-core').source)
    const v=await p.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>n.target[0]+' '+n.failureSummary.slice(0,90))]))
    if(v.length)errors.push([path,v])
   }
  }catch(e){console.error(path,e.message.slice(0,220));errors.push([path,e.stack.slice(0,240)]);await p.setViewportSize({width:1440,height:920})}
 }
 const storage=await p.evaluate(()=>[...Object.keys(localStorage),...Object.keys(sessionStorage)])
 const cookies=(await ctx.cookies()).map(c=>c.name)
 console.log('Third parties',Array.from(requests),'Storage',storage,'cookies',cookies)
 console.log('Issues',errors.length,JSON.stringify(errors.slice(0,10)))
 if(errors.length||requests.size||cookies.length||storage.length)process.exitCode=1
 }finally{await b.close()}
})()
