const cards=[...document.querySelectorAll('.card')],chips=[...document.querySelectorAll('.chip')],search=document.getElementById('search'),empty=document.getElementById('empty');
let cat='all';
function apply(){
  const q=search.value.trim().toLowerCase();let shown=0;
  cards.forEach(c=>{const ok=(cat==='all'||c.dataset.cat===cat)&&(!q||(c.dataset.text+' '+c.textContent).toLowerCase().includes(q));c.style.display=ok?'':'none';if(ok)shown++;});
  document.querySelectorAll('[data-section]').forEach(s=>{s.style.display=[...s.querySelectorAll('.card')].some(c=>c.style.display!=='none')?'':'none';});
  empty.style.display=shown?'none':'block';
}
chips.forEach(ch=>ch.addEventListener('click',()=>{chips.forEach(x=>x.classList.remove('on'));ch.classList.add('on');cat=ch.dataset.cat;apply();}));
search.addEventListener('input',apply);
