/* Volunteer form: 3 spacious steps, large icons and flags, same as Book a ride */
(function(){
var form=document.getElementById('volunteerForm');if(!form||form.dataset.volSteps)return;form.dataset.volSteps='1';
var body=document.getElementById('volunteerBody');if(!body)return;
var CA='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect width="15" height="40" fill="#d80621"/><rect x="45" width="15" height="40" fill="#d80621"/><path fill="#d80621" d="M30 7l2.2 5.4 4-2.6-1.2 5 5.2-1.4-3.4 4.6 4.4 1-4.8 2.6 2 4-4.6-2.4L32 28h-4l-1.8-4.8-4.6 2.4 2-4-4.8-2.6 4.4-1-3.4-4.6 5.2 1.4-1.2-5 4 2.6z"/></svg>';
var US='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">'+Array.from({length:13},function(_,i){return '<rect y="'+(i*40/13).toFixed(2)+'" width="60" height="'+(40/13+.2).toFixed(2)+'" fill="'+(i%2?'#fff':'#b22234')+'"/>'}).join('')+'<rect width="26" height="21.5" fill="#3c3b6e"/>'+Array.from({length:9},function(_,r){return Array.from({length:r%2?5:6},function(_,c){return '<circle cx="'+(2.4+c*4.3+(r%2?2.1:0)).toFixed(1)+'" cy="'+(2.2+r*2.2).toFixed(1)+'" r="1" fill="#fff"/>'}).join('')}).join('')+'</svg>';
var FLAG={Canada:'data:image/svg+xml,'+encodeURIComponent(CA),USA:'data:image/svg+xml,'+encodeURIComponent(US)};
function svg(paths){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>'}
var ICONS={
 name:svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
 email:svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
 whatsapp:svg('<path d="M21 12a9 9 0 1 1-16.6 4.6L3 21l4.5-1.3A9 9 0 0 1 21 12z"/><path d="M8.5 8.8c.3 3.2 3.5 6.4 6.7 6.7l1.3-1.8 2.7 1.2c-.4 1.7-1.8 2.8-3.6 2.6C10.5 17 7 13.5 6.5 8.4c-.2-1.8.9-3.2 2.6-3.6l1.2 2.7z"/>'),
 city:svg('<path d="M12 21s-6.5-5.4-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="11" r="2.5"/>'),
 school:svg('<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>'),
 weekly:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 primaryRole:svg('<path d="M12 21s-7-4.6-9.5-9C.8 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.2 8.5 21.5 12 19 16.4 12 21 12 21z"/>'),
 secondRole:svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1.2-3.4 3.6-5 6.5-5s5.3 1.6 6.5 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6.5M18.5 15.3c1.6.8 2.7 2.3 3.4 4.7"/>'),
 skills:svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>')};
Object.keys(ICONS).forEach(function(name){
 var input=form.querySelector('[name="'+name+'"]');if(!input)return;
 var field=input.closest('.field');if(!field||field.querySelector('.field-icon'))return;
 field.classList.add('has-icon');var icon=document.createElement('span');icon.className='field-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=ICONS[name];field.appendChild(icon);
 if(input.tagName==='SELECT')field.classList.add('has-select');
});
var CA_CITIES=['montreal','montréal','toronto','winnipeg','guelph','vancouver','calgary','edmonton','ottawa','quebec','halifax','hamilton','waterloo','kingston','london ontario','saskatoon','regina','victoria','kelowna','fredericton','charlottetown'];
var US_CITIES=['phoenix','pittsburgh','new york','chicago','boston','seattle','houston','dallas','atlanta','los angeles','san francisco','denver','miami','morgantown','tempe','austin','portland','philadelphia','washington'];
function countryFor(name,value){
 var v=(value||'').trim().toLowerCase();if(!v)return '';
 if(/(^|,|\b)canada\b/.test(v))return 'Canada';
 if(/(^|,|\b)(usa|united states)\b/.test(v))return 'USA';
 if(name==='city'){
  if(CA_CITIES.some(function(c){return v.indexOf(c)>-1}))return 'Canada';
  if(US_CITIES.some(function(c){return v.indexOf(c)>-1}))return 'USA';
 }
 if(name==='school'&&/(mcgill|concordia|toronto|waterloo|manitoba|guelph|mcmaster|ubc|british columbia|alberta|calgary|ottawa|queens|western|dalhousie|york university|carleton)/.test(v))return 'Canada';
 if(name==='school'&&/(arizona|west virginia|mit|massachusetts|ucla|california|texas|new york university|harvard|stanford|pittsburgh|phoenix)/.test(v))return 'USA';
 return '';
}
[] .forEach(function(name){
 var input=form.querySelector('[name="'+name+'"]');if(!input)return;
 var combo=input.closest('.combo');
 if(!combo){combo=document.createElement('div');combo.className='combo';input.parentNode.insertBefore(combo,input);combo.appendChild(input)}
 var chip=document.createElement('span');chip.className='flag-chip';chip.setAttribute('aria-hidden','true');combo.insertBefore(chip,input);
 function update(){var c=countryFor(name,input.value);chip.innerHTML=c?'<img alt="" src="'+FLAG[c]+'">':'';chip.classList.toggle('on',!!c)}
 input.addEventListener('input',update);input.addEventListener('change',update);update();
});
/* Build 3 steps from existing fields, names unchanged for Sheet mapping */
var heading=body.querySelector('h3'),intro=body.querySelector('h3 + p');
if(intro)intro.classList.add('vol-intro');
var grids=body.querySelectorAll('.form-grid');
var firstGrid=grids[0],skillsGrid=grids[1];
var availTitle=null;
body.querySelectorAll('p').forEach(function(p){if(/When are you usually available/.test(p.textContent))availTitle=p});
var choiceGrid=body.querySelector('.choice-grid'),consent=body.querySelector('.consent-stack'),submit=body.querySelector('.form-submit'),msg=body.querySelector('.form-msg');
function fieldOf(name){var el=form.querySelector('[name="'+name+'"]');return el?el.closest('.field'):null}
function makeStep(label){var s=document.createElement('div');s.className='vol-step';s.dataset.label=label;var g=document.createElement('div');g.className='form-grid';s.appendChild(g);return {step:s,grid:g}}
var s1=makeStep('Personal details'),s2=makeStep('Your role'),s3=makeStep('Availability and send');
['name','email','whatsapp'].forEach(function(n){var f=fieldOf(n);if(f){if(n==='name'||n==='email')f.classList.add('wide');s1.grid.appendChild(f)}});var addr=form.querySelector('.vol-address-group');if(addr)s1.grid.appendChild(addr);['school'].forEach(function(n){var f=fieldOf(n);if(f)s1.grid.appendChild(f)});
['weekly','primaryRole','secondRole'].forEach(function(n){var f=fieldOf(n);if(f){f.classList.add('wide');s2.grid.appendChild(f)}});
if(availTitle){availTitle.className='vol-avail-title';s3.step.appendChild(availTitle)}
if(choiceGrid)s3.step.appendChild(choiceGrid);
if(skillsGrid){skillsGrid.removeAttribute('style');s3.step.appendChild(skillsGrid)}
if(consent)s3.step.appendChild(consent);
var dots=document.createElement('div');dots.className='vol-stepdots';dots.setAttribute('aria-hidden','true');dots.innerHTML='<i class="on"></i><i></i><i></i>';
var label=document.createElement('div');label.className='vol-steplabel';label.textContent='Step 1 of 3: Personal details';
var err=document.createElement('div');err.className='vol-error';err.setAttribute('role','alert');
var nav=document.createElement('div');nav.className='vol-nav';
nav.innerHTML='<button type="button" class="vol-back" hidden>Back</button><button type="button" class="vol-next">Continue</button>';
var anchor=intro||heading;
[s1.step,s2.step,s3.step].forEach(function(s){body.insertBefore(s,submit||null)});
body.insertBefore(dots,s1.step);body.insertBefore(label,s1.step);
if(submit){s3.step.appendChild(submit)}
body.appendChild(err);body.appendChild(nav);if(msg)body.appendChild(msg);
if(firstGrid)firstGrid.remove();
var steps=[s1.step,s2.step,s3.step],cur=0;
var back=nav.querySelector('.vol-back'),next=nav.querySelector('.vol-next');
function show(i){
 cur=i;steps.forEach(function(s,j){s.classList.toggle('on',j===i)});
 dots.querySelectorAll('i').forEach(function(d,j){d.classList.toggle('on',j<=i)});
 label.textContent='Step '+(i+1)+' of 3: '+steps[i].dataset.label;
 back.hidden=i===0;next.hidden=i===2;err.classList.remove('on');err.textContent='';
}
function validStep(){
 var bad=null;
 steps[cur].querySelectorAll('[required]').forEach(function(el){
  if(bad)return;
  var v=(el.value||'').trim();
  if(!v||(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)))bad=el;
 });
 if(bad){
  var f=bad.closest('.field'),name=f?f.querySelector('span').textContent.replace(/\s+/g,' ').trim():'this field';
  err.textContent='Please complete: '+name+'.';err.classList.add('on');bad.focus();return false;
 }
 return true;
}
next.addEventListener('click',function(){if(validStep()&&cur<2){show(cur+1);form.scrollIntoView({behavior:'smooth',block:'start'})}});
back.addEventListener('click',function(){if(cur>0){show(cur-1);form.scrollIntoView({behavior:'smooth',block:'start'})}});
show(0);
})();
