(() => {
  const input=document.querySelector('#busca'),chips=[...document.querySelectorAll('[data-topic]')];
  const items=JSON.parse(document.querySelector('#search-index').textContent);
  const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
  let topic='', fileTimer;
  function render(update){
    const query=normalize(input.value.trim());let n=0;
    for(const item of items){
      const match=(!topic||item.topic===topic)&&normalize(item.text).includes(query);
      document.querySelector(`[data-post="${CSS.escape(item.id)}"]`).hidden=!match;
      n+=Number(match);
    }
    chips.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)));
    document.querySelector('#results').textContent=`${n} ${n===1?'artigo encontrado':'artigos encontrados'}`;
    document.querySelector('#empty').hidden=n!==0;
    if(update)try{
      const url=new URL(location.href);
      for(const [key,value] of [['q',input.value.trim()],['tema',topic]]) {
        if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
      }
      try{history.replaceState(null,'',url)}catch{
        // Alguns navegadores restringem replaceState para consultas em file://.
        if(location.protocol==='file:'){
          clearTimeout(fileTimer);
          if(url.href!==location.href){
            const focus=document.activeElement===input?'busca':document.activeElement?.dataset.topic;
            fileTimer=setTimeout(()=>{
              try{sessionStorage.setItem('cs-list-focus',JSON.stringify(focus??null))}catch{}
              location.replace(url.href);
            },450);
          }
        }
      }
    }catch{}
  }
  function restore(){
    try{const p=new URLSearchParams(location.search);input.value=p.get('q')||'';topic=chips.some(b=>b.dataset.topic===p.get('tema'))?p.get('tema'):''}catch{}
    render(false);
  }
  input.oninput=()=>render(true);
  chips.forEach(b=>b.onclick=()=>{topic=b.dataset.topic;render(true)});
  document.querySelector('#clear').onclick=()=>{input.value='';input.focus();render(true)};
  addEventListener('popstate',restore);restore();
  try{
    const focus=JSON.parse(sessionStorage.getItem('cs-list-focus'));
    sessionStorage.removeItem('cs-list-focus');
    if(focus==='busca'){input.focus();input.setSelectionRange(input.value.length,input.value.length)}
    else if(typeof focus==='string')chips.find(b=>b.dataset.topic===focus)?.focus();
  }catch{}
})();

