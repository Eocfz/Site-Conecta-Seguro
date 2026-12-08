(() => {
  'use strict';
  const $=selector=>document.querySelector(selector);
  const root=document.documentElement;
  function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
  function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
  const prefs={theme:root.dataset.theme||'system',size:Number(root.dataset.size)||0,contrast:root.dataset.contrast==='true',motion:root.dataset.motion==='true'};
  const modes=['system','light','dark'], names=['sistema','claro','escuro'];
  function sync(){
    Object.assign(root.dataset,prefs);
    const i=modes.indexOf(prefs.theme);
    const title=`Tema ${names[i]}. Ativar tema ${names[(i+1)%3]}`;
    $('#theme').setAttribute('aria-label',title);
    $('#theme').title=title;
    document.querySelectorAll('[data-pref]').forEach(b=>b.setAttribute('aria-pressed',String(Boolean(prefs[b.dataset.pref]))));
    $('[data-pref=size]').textContent=`Texto maior · ${['100%','112,5%','125%'][prefs.size]}`;
  }
  function changed(){sync();save('cs-prefs',prefs)}
  sync();
  $('#year').textContent=new Date().getFullYear();
  $('#theme').onclick=()=>{prefs.theme=modes[(modes.indexOf(prefs.theme)+1)%3];changed()};
  const panel=$('#panel'),access=$('#access'),menu=$('#menu'),drawer=$('#drawer');
  function togglePanel(open,focus=true){
    panel.hidden=!open;access.setAttribute('aria-expanded',String(open));
    if(open)panel.querySelector('button').focus();else if(focus)access.focus();
  }
  access.onclick=()=>togglePanel(panel.hidden);
  $('#close-panel').onclick=()=>togglePanel(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();togglePanel(false)}});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!access.contains(e.target))togglePanel(false,false)});
  panel.addEventListener('focusout',e=>{if(e.relatedTarget&&!panel.contains(e.relatedTarget)&&e.relatedTarget!==access)togglePanel(false,false)});
  document.querySelectorAll('[data-pref]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.pref;prefs[k]=k==='size'?(prefs.size+1)%3:!prefs[k];changed();
  });
  $('#reset').onclick=()=>{Object.assign(prefs,{size:0,contrast:false,motion:false});changed()};
  menu.onclick=()=>{togglePanel(false,false);drawer.showModal();menu.setAttribute('aria-expanded','true');$('#close-menu').focus()};
  $('#close-menu').onclick=()=>drawer.close();
  drawer.addEventListener('close',()=>{menu.setAttribute('aria-expanded','false');menu.focus()});
  drawer.onkeydown=e=>{
    if(e.key!=='Tab')return;
    const items=[...drawer.querySelectorAll('button,a')];
    if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}
    else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}
  };
  matchMedia('(min-width:56.01em)').addEventListener('change',e=>{if(e.matches&&drawer.open)drawer.close()});
  if(location.hash==='#busca')$('#busca')?.focus();
  const reading=$('.reading'),body=$('.article-body');
  let queued=false;
  function scroll(){
    queued=false;root.classList.toggle('scrolled',scrollY>2);
    if(!body)return;
    const box=body.getBoundingClientRect(),top=$('.mast').offsetHeight;
    reading.value=Math.min(1,Math.max(0,(top-box.top)/Math.max(1,box.height-innerHeight+top)));
    const headings=[...body.querySelectorAll('h2[id]')];
    const current=headings.filter(h=>h.getBoundingClientRect().top<=top+40).at(-1)||headings[0];
    document.querySelectorAll('.toc a,.mobile-toc a').forEach(a=>{
      if(current&&a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(scroll)}}
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);scroll();
  async function copyText(value,status){
    try{await navigator.clipboard.writeText(value);status.textContent='Copiado.';return}catch{}
    const input=document.createElement('textarea');input.value=value;input.setAttribute('aria-label','Texto para copiar');
    status.replaceChildren(input);input.select();
    try{if(document.execCommand('copy')){status.textContent='Copiado.';return}}catch{}
    status.prepend('Selecione e copie o texto abaixo.');
  }
  const share=$('#share');
  if(share){
    let url=document.querySelector('link[rel=canonical]').href;
    try{if(/^https?:$/.test(location.protocol)){const actual=new URL(location.href);actual.search='';actual.hash='';url=actual.href}}catch{}
    $('#whatsapp').href='https://wa.me/?text='+encodeURIComponent(url);
    if(navigator.share){share.innerHTML='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11v10h14V11M12 15V3m-5 5 5-5 5 5"/></svg> Compartilhar'}
    share.onclick=async()=>{
      if(navigator.share){try{await navigator.share({title:document.title,url});return}catch(err){if(err.name==='AbortError')return}}
      await copyText(url,$('#share-status'));
    };
  }
  if($('#email'))$('#email').onclick=()=>copyText($('#email').dataset.email,$('#email-status'));
  const checks=[...document.querySelectorAll('.checklist input')];
  if(checks.length){
    const key='cs-checklist',stored=read(key,[]);
    checks.forEach((c,i)=>{c.checked=Array.isArray(stored)&&stored[i]===true});
    function update(persist){
      const values=checks.map(c=>c.checked),n=values.filter(Boolean).length;
      $('#check-progress').value=n;
      $('#check-progress').setAttribute('aria-label',`${n} de ${checks.length}`);
      $('#check-status').textContent=`${n} de ${checks.length}`+(persist?(save(key,values)?' · Salvo neste navegador.':' · Armazenamento indisponível.'):'' );
    }
    checks.forEach(c=>c.onchange=()=>update(true));update(false);
  }
})();

