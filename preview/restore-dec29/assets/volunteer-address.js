/* Volunteer address: free text search, select a suggestion, editable parts.
   Suggestions use the BuddyRide /api/address proxy, never a third party
   directly from the browser. Manual entry always works. */
(function(){
'use strict';
var form=document.getElementById('volunteerForm');if(!form)return;
var names={line1:'addressLine1',line2:'addressLine2',city:'city',province:'addressProvince',postal:'addressPostal',country:'addressCountry'};
var els={},hidden=form.querySelector('[name=address]');
Object.keys(names).forEach(function(k){els[k]=form.querySelector('[name='+names[k]+']')});
if(!els.line1||!hidden)return;
var CA=/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,US=/^\d{5}(-\d{4})?$/;
function clean(v){return String(v||'').trim().replace(/\s+/g,' ')}
function read(){var p={};Object.keys(els).forEach(function(k){p[k]=els[k]?els[k].value:''});return p}
function compose(p){var region=[clean(p.province),clean(p.postal).toUpperCase()].filter(Boolean).join(' ');
 return [clean(p.line1),clean(p.line2),clean(p.city),region,clean(p.country)].filter(Boolean).join(', ')}
function errors(p){var e={};
 if(!clean(p.line1))e.line1='Please add address line 1, your street address.';
 if(!clean(p.city))e.city='Please add the city.';
 if(!clean(p.province))e.province='Please add the province or state.';
 var postal=clean(p.postal),country=clean(p.country);
 if(!postal)e.postal='Please add the postal or ZIP code.';
 else if(/^canada$/i.test(country)&&!CA.test(postal))e.postal='Canadian postal code looks like H2Z 1X4. Please check it.';
 else if(/^(usa|united states)$/i.test(country)&&!US.test(postal))e.postal='USA ZIP code is 5 numbers, example 85004. Please check it.';
 if(!country)e.country='Please add the country.';
 else if(!/^(canada|usa|united states)$/i.test(country))e.country='BuddyRide volunteers are in Canada and the USA. Please choose Canada or USA.';
 return e}
function sync(){hidden.value=compose(read())}
function validate(show){sync();var e=errors(read()),first=null;
 Object.keys(els).forEach(function(k){if(!els[k])return;var bad=!!e[k];
  var f=els[k].closest('.field');if(f)f.classList.toggle('invalid',!!show&&bad);
  els[k].setCustomValidity(show&&bad?e[k]:'');
  if(bad&&!first)first=els[k]});
 var box=form.querySelector('.vol-address-error');
 if(box){var msgs=Object.keys(e).map(function(k){return e[k]});
  box.textContent=show?msgs.join(' '):'';box.classList.toggle('show',!!show&&msgs.length>0)}
 if(show&&first)first.focus();
 return Object.keys(e).length===0}
Object.keys(els).forEach(function(k){if(els[k]){els[k].addEventListener('input',function(){sync();validate(false)});
 els[k].addEventListener('change',sync)}});
form.addEventListener('submit',function(ev){if(!validate(true)){ev.preventDefault();ev.stopImmediatePropagation()}},true);
document.addEventListener('click',function(ev){
 if(ev.target.closest&&ev.target.closest('#volunteerForm .vol-next')&&!validate(true)){
  ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation()}},true);
/* Suggestions */
var input=els.line1,combo=input.closest('.combo');if(!combo)return;
var box=document.createElement('div');box.className='suggest address-suggest vol-address-suggest';
box.setAttribute('role','listbox');combo.appendChild(box);
var items=[],active=-1,timer=null,controller=null,seq=0;
function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function close(){box.classList.remove('open');input.setAttribute('aria-expanded','false')}
function manual(q){return{label:q,first:q,second:'Use this typed address',manual:true}}
function render(list,note){items=list;active=items.length?0:-1;
 box.innerHTML=(note?'<div class="none">'+esc(note)+'</div>':'')+items.map(function(d,i){
  return '<button type="button" role="option" data-i="'+i+'" class="'+(i===active?'active':'')+'"><span>'+esc(d.first)+'<small>'+esc(d.second||'')+'</small></span></button>'}).join('');
 box.classList.add('open');input.setAttribute('aria-expanded','true');
 box.querySelectorAll('button').forEach(function(btn){btn.addEventListener('pointerdown',function(e){e.preventDefault();pick(+btn.dataset.i)})})}
function fill(d){var p=d.parts||{};
 if(d.manual){els.line1.value=d.label}
 else{els.line1.value=p.line1||d.first||'';els.line2.value=p.line2||'';els.city.value=p.city||'';
  els.province.value=p.province||'';els.postal.value=p.postal||'';els.country.value=p.country||''}
 Object.keys(els).forEach(function(k){if(els[k])els[k].dispatchEvent(new Event('input',{bubbles:true}))});
 sync();validate(false)}
function pick(i){if(!items[i])return;fill(items[i]);close()}
function search(){var q=input.value.trim(),my=++seq;
 if(q.length<4){close();return}
 render([manual(q)],'Searching addresses...');
 if(controller)controller.abort();
 controller=('AbortController' in window)?new AbortController():null;
 fetch('/api/address?q='+encodeURIComponent(q),controller?{signal:controller.signal}:undefined)
 .then(function(r){if(!r.ok)throw new Error('lookup');return r.json()})
 .then(function(data){if(my!==seq)return;
  var found=(data.suggestions||[]).filter(function(d){return d.label&&d.first});
  var seen={},uniq=[];
  found.forEach(function(d){var k=d.label.toLowerCase();if(!seen[k]){seen[k]=1;uniq.push(d)}});
  render(uniq.slice(0,7).concat([manual(q)]),uniq.length?'':'No address match found. You can keep typing or use your typed address.')})
 .catch(function(e){if(e&&e.name==='AbortError')return;if(my!==seq)return;
  render([manual(q)],'Address suggestions are unavailable right now. You can type your full address.')})}
input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(search,350)});
input.addEventListener('focus',function(){if(input.value.trim().length>=4){clearTimeout(timer);timer=setTimeout(search,100)}});
input.addEventListener('blur',function(){setTimeout(close,180)});
input.addEventListener('keydown',function(e){
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!box.classList.contains('open'))search();
  active=Math.min(items.length-1,Math.max(0,active+(e.key==='ArrowDown'?1:-1)));
  box.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('active',i===active)})}
 else if(e.key==='Enter'&&box.classList.contains('open')&&active>=0){e.preventDefault();pick(active)}
 else if(e.key==='Escape')close()});
sync();
})();
