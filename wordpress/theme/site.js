(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const contact = 'contact@ardom.ro';
  const email = (subject, body) => 'mailto:' + contact + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  const route = document.body.dataset.route;
  const header = one('.site-header');
  let active;
  function closeMenu() {
    if (!active) return;
    document.getElementById(active.getAttribute('aria-controls')).hidden = true;
    active.setAttribute('aria-expanded', 'false');
    if (active.matches('.menu-toggle')) active.setAttribute('aria-label','Deschide meniul');
    active = null;
  }
  for (const link of all('a', header)) {
    if (link.pathname === location.pathname && !link.hash) link.setAttribute('aria-current','page');
  }
  for (const button of all('button[aria-controls]', header)) {
    button.addEventListener('click', () => {
      const wasOpen = active === button;
      closeMenu();
      if (wasOpen) return;
      active = button;
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
      button.setAttribute('aria-expanded','true');
      if (button.matches('.menu-toggle')) button.setAttribute('aria-label','Închide meniul');
    });
  }
  for (const event of ['pointerdown','focusin']) document.addEventListener(event,e=>{
    if (!header.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && active) { active.focus(); closeMenu(); }
  });
  header.addEventListener('click', e=>{ if (e.target.closest('a,.button')) closeMenu(); });
  matchMedia('(min-width:1030px)').addEventListener('change',closeMenu);

  const dialog = one('.support');
  const projects = JSON.parse(one('#ardom-projects').textContent);
  const [project, need] = all('select', dialog);
  const kinds = all('.switcher button', dialog);
  const copy = one('.copy-link', dialog);
  const note = one('#mail-note');
  let kind;
  function update(reset) {
    const company = kind === 'company';
    const p = projects[project.value];
    kinds.forEach((b,i)=>b.setAttribute('aria-pressed',String(company === (i === 0))));
    one('#dialog-title').textContent = company ? 'Sponsorizare' : 'Donație individuală';
    one('.field-hint',dialog).textContent = (p.id === 'create-and-belong' ? p.name : p.category) + ' · În dezvoltare';
    need.closest('label').hidden = !company;
    if (reset) need.replaceChildren(new Option('Alegem împreună cu ARDOM',''), ...p.support.map(s=>new Option(s,s)));
    one('.brief-link',dialog).hidden = !(company && p.id === 'grow-together');
    note.firstChild.nodeValue = (company ? 'Solicită bugetul și pașii pentru sponsorizare.' : 'Solicită detaliile pentru donație.') +
      ' Poți edita mesajul în aplicația de e-mail înainte de trimitere. Nu se face nicio plată pe site. Nu trimite date de card sau acte personale. ';
    copy.lastChild.nodeValue = contact;
    one('[role=status]',dialog).textContent = '';
    const body = ['Bună ziua,','',
      (company ? 'Compania noastră dorește să sprijine proiectul ' : 'Aș dori să fac o donație pentru proiectul ') + p.name + '.',
      ...(company && need.value ? ['Ne interesează în special ' + need.value.toLowerCase() + '.'] : []),
      company ? 'Ne puteți trimite nevoile prioritare, bugetul estimat și pașii pentru o sponsorizare?' : 'Îmi puteți trimite modalitățile de donație disponibile pentru acest proiect?',
      '',company ? 'Vă mulțumim!' : 'Vă mulțumesc!'].join('\r\n');
    one('a.button',dialog).href = email((company?'Sponsorizare':'Donație') + ' pentru ' + p.name,body);
  }
  for (const b of all('[data-kind]')) b.addEventListener('click',()=>{
    project.value = route.endsWith('/create-and-belong') ? 'create-and-belong' : 'grow-together';
    kind = b.dataset.kind;
    update(true);
    dialog.showModal();
    dialog.scrollTop = 0;
    one('#dialog-title').focus({preventScroll:true});
  });
  kinds.forEach((b,i)=>b.addEventListener('click',()=>{kind = i ? 'person':'company';update(true);}));
  project.addEventListener('change',()=>update(true));
  need.addEventListener('change',()=>update(false));
  dialog.addEventListener('click',e=>{ if(e.target === dialog || e.target.closest('.icon-btn,.archive-link')) dialog.close(); });
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(contact);
      copy.lastChild.nodeValue = 'Adresă copiată';
      one('[role=status]',dialog).textContent = 'Adresă copiată';
    } catch { copy.lastChild.nodeValue = 'Copiază manual ' + contact; }
  });

  for (const gallery of all('.gallery')) {
    const slides = all('.slide',gallery);
    let current = 0, touch;
    function move(step) {
      current = (current + step + slides.length) % slides.length;
      slides.forEach((s,i)=>s.setAttribute('aria-hidden',String(i!==current)));
      one('.counter',gallery).firstChild.nodeValue = String(current+1).padStart(2,'0');
      one('[aria-live]',gallery).textContent = (current+1)+' din '+slides.length+'. '+one('img',slides[current]).alt;
    }
    move(0);
    all('button',gallery).forEach((b,i)=>b.addEventListener('click',()=>move(i?1:-1)));
    gallery.addEventListener('touchstart',e=>{touch=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
    gallery.addEventListener('touchend',e=>{
      if (!touch) return;
      const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.6) move(dx>0?-1:1);
      touch=null;
    });
  }
  const form = one('.contact-form');
  if (form) {
    const message = one('textarea',form);
    const clear = () => { one('[role=status]',form)?.remove(); message.setCustomValidity(''); };
    form.addEventListener('reset', clear);
    form.addEventListener('input',()=>{
      clear();
      if(message.value && !message.value.trim())message.setCustomValidity('Scrie un mesaj înainte de a continua.');
    });
    form.addEventListener('submit',e=>{
      e.preventDefault();
      clear();
      const f = new FormData(form);
      const signature = [f.get('name').trim(), f.get('email').trim()].filter(Boolean).join('\n');
      const body = [message.value.trim(),signature].filter(Boolean).join('\n\n');
      const subject = f.get('subject').trim();
      if (!subject || !message.value.trim()) return;
      const fallback = document.createElement('div');
      fallback.setAttribute('role','status');
      fallback.innerHTML = '<p class="mt-4">Dacă aplicația nu s-a deschis, copiază mesajul și trimite-l la contact@ardom.ro.</p><label class="field">Mesaj pregătit<textarea readonly rows="5"></textarea></label>';
      const draft = one('textarea',fallback);
      draft.value = subject+'\n\n'+body;
      draft.addEventListener('focus',()=>draft.select());
      form.append(fallback);
      location.href = email(subject,body);
    });
    one('fieldset',form).disabled=false;
  }
  const search = one('.search-input');
  if (search) {
    const plain = s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim();
    const rows = all('[data-search]').map(a=>[a,plain(a.textContent+' '+a.dataset.search)]);
    function filter() {
      const q = plain(search.value);
      let count=0;
      for(const [a,text] of rows) { a.hidden = !text.includes(q); if(!a.hidden) count++; }
      one('main [role=status]').textContent = count ? count+(count===1?' pagină':' pagini') : 'Nu am găsit pagini. Încearcă alt cuvânt.';
    }
    search.addEventListener('input',filter);
    filter();
  }
  const grid = one('.grid-demo');
  if(grid){
    const button=one('button',grid.parentElement);
    const lines=document.createElement('div');
    lines.className='grid-lines shell twelve';
    lines.setAttribute('aria-hidden','true');
    lines.innerHTML='<i></i>'.repeat(12);
    button.addEventListener('click',()=>{
      if(lines.isConnected) lines.remove(); else grid.after(lines);
      button.textContent=lines.isConnected?'Ascunde grila':'Arată grila';
      button.setAttribute('aria-pressed',String(lines.isConnected));
    });
    for(const b of all('.swatch')){
      const token=one('.paint',b).style.background.match(/--[\w-]+/)[0];
      const hex=getComputedStyle(document.documentElement).getPropertyValue(token).trim().toUpperCase();
      one('.hex',b).textContent=hex;
      const use=one('.use',b), initial=use.textContent;
      b.addEventListener('click',async()=>{
        try{await navigator.clipboard.writeText(hex);use.textContent='Cod copiat';}
        catch{use.textContent='Copiază codul afișat';}
        one('.palette [role=status]').textContent=use.textContent;
        setTimeout(()=>{use.textContent=initial;},2300);
      });
    }
  }

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const hero=one('.cover'), art=all('.cover .craft'), photo=one('.mission-photo img');
  if(hero && !reduced.matches){
    const desktop=matchMedia('(min-width:760px)');
    const limit=x=>Math.min(1,Math.max(0,x));
    let frame;
    function scroll(){
      frame=null;
      const rect=hero.getBoundingClientRect();
      const progress=limit(-rect.top/rect.height);
      art.forEach((el,i)=>{
        const x=(i%2?1:-1)*(desktop.matches?26:11)*progress;
        el.style.transform='translate('+x+'%,'+(-progress*(desktop.matches?28:10))+'%) rotate('+(i%2?15:-13)*progress+'deg)';
      });
      if(photo){
        const r=photo.parentElement.getBoundingClientRect();
        photo.style.transform='scale('+(1+(desktop.matches?.19:.07)*limit((r.top+r.height/2-innerHeight/2)/(innerHeight/2+r.height/2)))+')';
      }
    }
    for(const event of ['scroll','resize']) addEventListener(event,()=>{frame??=requestAnimationFrame(scroll);},{passive:true});
    scroll();
    art.forEach((el,i)=>{
      const sign=i%2?1:-1;
      one('img',el).animate([{transform:'none'},{transform:'translateY('+sign*(desktop.matches?9:4)+'px) rotate('+sign*3+'deg)'}],
        {duration:3500+i*360,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
      el.firstElementChild.style.transition='transform .45s ease-out';
    });
    hero.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const r=hero.getBoundingClientRect();
      art.forEach((el,i)=>{
        const k=i%2?20:-20;
        el.firstElementChild.style.transform='translate('+((e.clientX-r.left)/r.width-.5)*k+'px,'+((e.clientY-r.top)/r.height-.5)*k+'px)';
      });
    });
    hero.addEventListener('pointerleave',()=>art.forEach(el=>el.firstElementChild.style.transform='none'));
  }
  if(!reduced.matches && 'IntersectionObserver' in window && !search){
    const reveal=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        all('.row-inner',entry.target).forEach((el,i)=>el.animate([{transform:'translateY(78%) rotate(1deg)'},{transform:'none'}],{duration:500,delay:i*70,fill:'backwards',easing:'ease-out'}));
        reveal.unobserve(entry.target);
      }
    });
    all('.list-reveal').forEach(el=>reveal.observe(el));
  }
})();
