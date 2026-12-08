(() => {
  const $=s=>document.querySelector(s),form=$('#editor'),f=form.elements,status=$('#editor-status');
  const key='conecta-seguro-posts-v1';
  const allowed=new Set('p h2 h3 ul ol li strong em br a'.split(' '));
  let drafts=[],id=null;
  try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))drafts=stored.filter(p=>p&&typeof p.id==='string')}catch{}
  function safeUrl(raw){try{const url=new URL(raw);return url.protocol==='https:'?url.href:''}catch{return ''}}
  function clean(html){
    // O conteúdo de template permanece inerte até a reconstrução pela lista permitida.
    const inert=document.createElement('template');inert.innerHTML=String(html||'');
    const box=document.createElement('div');
    function append(src,dst){
      for(const child of src.childNodes){
        if(child.nodeType===Node.TEXT_NODE){dst.append(child.textContent);continue}
        if(child.nodeType!==Node.ELEMENT_NODE)continue;
        if(!allowed.has(child.localName)){dst.append(child.textContent);continue}
        const el=document.createElement(child.localName);
        if(el.localName==='a'){
          const url=safeUrl(child.getAttribute('href'));
          if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}
        }
        append(child,el);dst.append(el);
      }
    }
    append(inert.content,box);return box;
  }
  const sources=()=>f.sources.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  function fieldHint(el,validate=false){
    let error='';
    if(validate&&el.required&&(el.type==='checkbox'?!el.checked:!el.value.trim()))error='Preencha este campo.';
    if(validate&&el.name==='minutes'&&!el.validity.valid)error='Informe um número inteiro entre 1 e 20.';
    if(validate&&el.name==='sources'&&sources().some(u=>!safeUrl(u)))error='Use uma URL completa iniciada por https:// em cada linha.';
    if(validate&&el.name==='body'&&!clean(el.value).textContent.trim())error='Escreva o conteúdo do artigo.';
    el.setAttribute('aria-invalid',String(Boolean(error)));
    $('#help-'+el.name).textContent=error||(el.matches('textarea,input[type=text],input:not([type])')?`${el.value.length} caracteres${el.maxLength>0?' de '+el.maxLength:''}`:'');
    return !error;
  }
  const controls=[...form.querySelectorAll('[name]')];
  controls.forEach(el=>{el.oninput=()=>fieldHint(el,el.getAttribute('aria-invalid')==='true');fieldHint(el)});
  function post(){
    const old=drafts.find(p=>p.id===id);
    return {id:id||'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title:f.title.value.trim(),category:f.category.value,tag:f.category.value,date:old?.date||new Date().toISOString().slice(0,10),minutes:Number(f.minutes.value),excerpt:f.excerpt.value.trim(),art:old?.art||'privacy',visual:old?.visual||'Ilustração de privacidade digital.',body:clean(f.body.value).innerHTML,sources:sources().map((u,i)=>[old?.sources?.find(s=>s[1]===u)?.[0]||`Fonte ${i+1}`,safeUrl(u)])};
  }
  function persist(next){
    try{localStorage.setItem(key,JSON.stringify(next));drafts=next;list();return true}catch{status.textContent='Armazenamento indisponível. Copie o rascunho na pré-visualização.';return false}
  }
  function reset(){
    id=null;form.reset();controls.forEach(el=>fieldHint(el));view(false);f.title.focus();
  }
  function edit(p){
    id=p.id;
    for(const k of ['title','category','minutes','excerpt','body'])f[k].value=p[k]??'';
    f.sources.value=(p.sources||[]).map(s=>s[1]).join('\n');f.checked.checked=false;
    controls.forEach(el=>fieldHint(el));view(false);f.title.focus();
  }
  function btn(s,fn){const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=fn;return b}
  function safePost(p){return {...p,body:clean(p.body).innerHTML,sources:(p.sources||[]).map(([name,url])=>[String(name),safeUrl(url)]).filter(s=>s[1])}}
  async function copy(p){
    const json=JSON.stringify(safePost(p),null,2);
    try{await navigator.clipboard.writeText(json);status.textContent='Objeto copiado para data/posts.js.'}catch{
      const area=document.createElement('textarea');area.value=json;area.setAttribute('aria-label','Objeto para copiar');status.replaceChildren('Selecione e copie o objeto.',area);area.select();
    }
  }
  function list(){
    const box=$('#drafts');box.replaceChildren();$('#export').disabled=!drafts.length;
    if(!drafts.length){box.textContent='Nenhum rascunho salvo.';return}
    for(const p of drafts){
      const row=document.createElement('div');row.className='draft';const title=document.createElement('h3');title.textContent=p.title;
      const buttons=document.createElement('div');buttons.className='actions';
      buttons.append(btn('Editar',()=>edit(p)),btn('Copiar como objeto para data/posts.js',()=>copy(p)),btn('Excluir',()=>{
        buttons.replaceChildren(btn('Confirmar exclusão',()=>{if(persist(drafts.filter(d=>d.id!==p.id))){if(id===p.id)reset();status.textContent='Rascunho excluído.'}}),btn('Cancelar',list));buttons.firstChild.focus();
      }));
      row.append(title,buttons);box.append(row);
    }
  }
  form.onsubmit=e=>{
    e.preventDefault();const invalid=controls.filter(el=>!fieldHint(el,true));
    if(invalid.length){invalid[0].focus();status.textContent='Confira os campos indicados.';return}
    const p=post(),next=id?drafts.map(d=>d.id===id?p:d):[p,...drafts];
    if(persist(next)){id=p.id;status.textContent='Rascunho salvo neste navegador.'}
  };
  function view(show){
    form.hidden=show;const preview=$('#preview');preview.hidden=!show;
    $('#edit-view').setAttribute('aria-pressed',String(!show));$('#preview-view').setAttribute('aria-pressed',String(show));
    if(!show)return;
    const p=post();preview.replaceChildren();
    for(const [tag,value] of [['small',p.category],['h2',p.title],['p',p.excerpt],['small',`Equipe Conecta Seguro · ${p.date} · ${p.minutes} min de leitura`]]){
      const el=document.createElement(tag);el.textContent=value;preview.append(el);
    }
    const body=clean(p.body);body.className='article-body';preview.append(body);
    if(p.sources.length){const h=document.createElement('h3');h.textContent='Fontes para consulta';preview.append(h);for(const [s,u] of p.sources){if(!u)continue;const a=document.createElement('a');a.href=u;a.textContent=s+' · '+u;a.rel='noopener noreferrer';a.target='_blank';preview.append(a)}}
    preview.append(btn('Copiar como objeto para data/posts.js',()=>copy(p)));
  }
  $('#new').onclick=reset;$('#edit-view').onclick=()=>view(false);$('#preview-view').onclick=()=>view(true);
  $('#export').onclick=()=>{
    const blob=new Blob([JSON.stringify(drafts.map(safePost),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='conecta-seguro-novas-postagens.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  list();
})();

