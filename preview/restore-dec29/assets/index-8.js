(function(){var p=document.getElementById('sidePane'),s=document.getElementById('sideScrim'),b=document.getElementById('burgerBtn'),c=document.getElementById('sideClose');
function open(){p.classList.add('open');s.classList.add('open');p.setAttribute('aria-hidden','false');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';c.focus()}
function close(){p.classList.remove('open');s.classList.remove('open');p.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');document.body.style.overflow='';b.focus()}
b.addEventListener('click',open);c.addEventListener('click',close);s.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('open'))close()});
p.querySelectorAll('.side-sec>button').forEach(function(btn){btn.addEventListener('click',function(){var sec=btn.parentElement,was=sec.classList.contains('open');
p.querySelectorAll('.side-sec').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
if(!was){sec.classList.add('open');btn.setAttribute('aria-expanded','true')}})});
p.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){p.classList.remove('open');s.classList.remove('open');document.body.style.overflow=''})});
})();
