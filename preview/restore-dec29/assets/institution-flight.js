/* Institution logos and flight number, Raphael Dec 30.
   Institutions show their own logo, never a country flag. Country flags
   stay on country, airport, phone code and settlement city fields.
   Logo source: curated local copies of each institution favicon mark in
   assets/institutions/, checked Dec 30. No hotlinking. Institutions
   without a curated logo get clean initials, never a flag or broken image.
   Flight number: required, normalized to uppercase with no spaces, for
   example KL 671 becomes KL671, so automated tracking uses the exact
   flight with arrival date and airport. */
(function(){
'use strict';
var BASE=(function(){var s=document.currentScript&&document.currentScript.src||'';
  return s?s.replace(/institution-flight\.js.*$/,''):'assets/';})();
/* Curated: normalized institution name -> [logo file, city] */
var LOGOS={
 'mcgill university':['mcgill.ca.png','Montreal'],
 'concordia university':['concordia.ca.png','Montreal'],
 'universite de montreal':['umontreal.ca.png','Montreal'],
 'universite du quebec a montreal':['uqam.ca.png','Montreal'],
 'hec montreal':['hec.ca.png','Montreal'],
 'ecole de technologie superieure':['etsmtl.ca.png','Montreal'],
 'universite de sherbrooke':['usherbrooke.ca.png','Sherbrooke'],
 'university of toronto':['utoronto.ca.png','Toronto'],
 'university of toronto mississauga':['utoronto.ca.png','Mississauga'],
 'university of toronto scarborough':['utoronto.ca.png','Scarborough'],
 'york university':['yorku.ca.png','Toronto'],
 'toronto metropolitan university':['torontomu.ca.png','Toronto'],
 'university of waterloo':['uwaterloo.ca.png','Waterloo'],
 'wilfrid laurier university':['wlu.ca.png','Waterloo'],
 'university of guelph':['uoguelph.ca.png','Guelph'],
 'university of western ontario':['uwo.ca.png','London'],
 'western university':['uwo.ca.png','London'],
 'queens university':['queensu.ca.png','Kingston'],
 'university of ottawa':['uottawa.ca.png','Ottawa'],
 'carleton university':['carleton.ca.png','Ottawa'],
 'brock university':['brocku.ca.png','St. Catharines'],
 'trent university':['trentu.ca.png','Peterborough'],
 'university of manitoba':['umanitoba.ca.png','Winnipeg'],
 'university of winnipeg':['uwinnipeg.ca.jpg','Winnipeg'],
 'university of regina':['uregina.ca.png','Regina'],
 'university of saskatchewan':['usask.ca.png','Saskatoon'],
 'university of alberta':['ualberta.ca.png','Edmonton'],
 'university of calgary':['ucalgary.ca.png','Calgary'],
 'university of british columbia':['ubc.ca.png','Vancouver'],
 'simon fraser university':['sfu.ca.png','Burnaby'],
 'dalhousie university':['dal.ca.png','Halifax'],
 'memorial university of newfoundland':['mun.ca.png',"St. John's"],
 'university of new brunswick':['unb.ca.png','Fredericton'],
 'university of prince edward island':['upei.ca.png','Charlottetown'],
 'arizona state university':['asu.edu.png','Tempe'],
 'west virginia university':['wvu.edu.png','Morgantown'],
 'university of pittsburgh':['pitt.edu.png','Pittsburgh'],
 'pennsylvania state university':['psu.edu.png','University Park']
};
function norm(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/['’]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
/* Split a picker label "Name, Province, Canada" into parts. */
function parseLabel(label){
  var parts=(label||'').split(',').map(function(p){return p.trim()}).filter(Boolean);
  if(parts.length>=3&&/^(canada|usa|united states)$/i.test(parts[parts.length-1])){
    return {name:parts.slice(0,-2).join(', '),state:parts[parts.length-2],country:parts[parts.length-1]};
  }
  return {name:(label||'').trim(),state:'',country:''};
}
function initials(name){
  var skip={university:1,universite:1,the:1,of:1,de:1,du:1,des:1,la:1,le:1,at:1,and:1,college:1};
  var words=norm(name).split(' ').filter(function(w){return w&&!skip[w]});
  if(!words.length)words=norm(name).split(' ').filter(Boolean);
  return words.slice(0,2).map(function(w){return w[0].toUpperCase()}).join('')||'?';
}
function makeChip(name){
  var chip=document.createElement('span');chip.className='inst-chip on';
  chip.setAttribute('aria-hidden','true');
  var hit=LOGOS[norm(name)];
  function fallback(){chip.innerHTML='';var s=document.createElement('span');
    s.className='inst-initials';s.textContent=initials(name);chip.appendChild(s)}
  if(hit){
    var img=document.createElement('img');
    img.alt=name+' logo';img.loading='lazy';img.decoding='async';
    img.addEventListener('error',fallback);
    img.src=BASE+'institutions/'+hit[0];
    chip.appendChild(img);
  }else fallback();
  return chip;
}
function cityOf(name){var hit=LOGOS[norm(name)];return hit?hit[1]:''}

function attachInstitution(input){
  if(!input||input.dataset.instLogo)return;
  input.dataset.instLogo='1';
  var combo=input.closest('.combo');
  if(!combo){combo=document.createElement('div');combo.className='combo';
    input.parentNode.insertBefore(combo,input);combo.appendChild(input)}
  /* Remove any country flag chip an earlier asset put on this institution. */
  combo.querySelectorAll('.flag-chip').forEach(function(c){c.remove()});
  var chip=makeChip('');chip.classList.remove('on');
  combo.insertBefore(chip,input);
  function update(){
    combo.querySelectorAll('.flag-chip').forEach(function(c){c.remove()});
    var value=input.value.trim();
    var parsed=parseLabel(value);
    var known=!!LOGOS[norm(parsed.name)];
    var show=known||!!parsed.country||parsed.name.split(/\s+/).filter(Boolean).length>=2;
    if(!value||!show){chip.classList.remove('on');chip.innerHTML='';return}
    var fresh=makeChip(parsed.name);
    chip.innerHTML='';while(fresh.firstChild)chip.appendChild(fresh.firstChild);
    chip.classList.add('on');
    chip.title=parsed.name;
  }
  input.addEventListener('input',update);
  input.addEventListener('change',update);
  update();
  /* Suggestion rows: logo or initials left, name, city and province or
     state as secondary text. Remove flags earlier assets inserted. */
  new MutationObserver(function(){
    combo.querySelectorAll('.suggest button').forEach(function(btn){
      btn.querySelectorAll('.suggest-flag').forEach(function(f){f.remove()});
      if(btn.dataset.instLogo)return;
      var label=btn.querySelector('span'),tag=btn.querySelector('small');
      if(!label)return;
      btn.dataset.instLogo='1';
      var parsed=parseLabel(label.textContent.trim());
      if(!parsed.country)return; /* typed Other row, leave as is */
      label.textContent=parsed.name;
      var city=cityOf(parsed.name);
      var secondary=[city,parsed.state].filter(Boolean).join(', ');
      if(tag)tag.textContent=secondary;
      else if(secondary){tag=document.createElement('small');tag.textContent=secondary;btn.appendChild(tag)}
      btn.insertBefore(makeChip(parsed.name),label);
    });
  }).observe(combo,{childList:true,subtree:true});
}
['#rideForm [name="university"]','#volunteerForm [name="school"]',
 '#vacancyForm [name="school"]'].forEach(function(sel){
  attachInstitution(document.querySelector(sel));
});

/* Vacancy school was free text. Give it the same institution picker. */
(function(){
  var input=document.querySelector('#vacancyForm [name="school"]');
  if(!input||input.dataset.search)return;
  input.setAttribute('autocomplete','off');input.setAttribute('role','combobox');
  input.setAttribute('aria-expanded','false');
  input.placeholder='Type university name, example McGill';
  var combo=input.closest('.combo');
  var box=document.createElement('div');box.className='suggest';box.setAttribute('role','listbox');
  combo.appendChild(box);
  var all=[];
  fetch('universities-ca-us.json').then(function(r){return r.ok?r.json():Promise.reject()})
    .then(function(d){all=d.institutions}).catch(function(){});
  function render(){
    var q=norm(input.value);
    if(!q||!all.length){box.classList.remove('open');return}
    var items=all.filter(function(r){return norm(r[0]).indexOf(q)>-1}).slice(0,8);
    box.innerHTML='';
    if(!items.length){box.innerHTML='<div class="none">No match found. Type the full name.</div>'}
    items.forEach(function(r){
      var label=r[0]+', '+r[1]+', '+r[2];
      var btn=document.createElement('button');btn.type='button';btn.setAttribute('role','option');
      var span=document.createElement('span');span.textContent=r[0];
      var small=document.createElement('small');
      small.textContent=[cityOf(r[0]),r[1]].filter(Boolean).join(', ');
      btn.appendChild(makeChip(r[0]));btn.appendChild(span);btn.appendChild(small);
      btn.dataset.instLogo='1';
      btn.addEventListener('pointerdown',function(e){e.preventDefault();
        input.value=label;box.classList.remove('open');
        input.dispatchEvent(new Event('change',{bubbles:true}))});
      box.appendChild(btn);
    });
    box.classList.add('open');input.setAttribute('aria-expanded','true');
  }
  input.addEventListener('input',render);
  input.addEventListener('focus',render);
  input.addEventListener('blur',function(){setTimeout(function(){
    box.classList.remove('open');input.setAttribute('aria-expanded','false')},150)});
})();

/* Flight number */
var AIRLINE_CODES={'air canada':'AC','air transat':'TS','westjet':'WS','porter airlines':'PD',
 'flair airlines':'F8','american airlines':'AA','delta air lines':'DL','united airlines':'UA',
 'southwest airlines':'WN','jetblue':'B6','alaska airlines':'AS','hawaiian airlines':'HA',
 'spirit airlines':'NK','frontier airlines':'F9','british airways':'BA','air france':'AF',
 'klm':'KL','lufthansa':'LH','swiss':'LX','turkish airlines':'TK','emirates':'EK',
 'qatar airways':'QR','etihad airways':'EY','ethiopian airlines':'ET','kenya airways':'KQ',
 'rwandair':'WB','egyptair':'MS','royal air maroc':'AT','air senegal':'HC','asky airlines':'KP',
 'asky':'KP','brussels airlines':'SN','iberia':'IB','tap air portugal':'TP','aer lingus':'EI',
 'virgin atlantic':'VS','icelandair':'FI','finnair':'AY','sas scandinavian':'SK',
 'lot polish airlines':'LO','austrian airlines':'OS','air india':'AI','indigo':'6E',
 'cathay pacific':'CX','singapore airlines':'SQ','malaysia airlines':'MH','thai airways':'TG',
 'vietnam airlines':'VN','philippine airlines':'PR','china airlines':'CI','eva air':'BR',
 'air china':'CA','china southern':'CZ','china eastern':'MU','hainan airlines':'HU',
 'ana all nippon':'NH','japan airlines':'JL','korean air':'KE','asiana airlines':'OZ',
 'qantas':'QF','air new zealand':'NZ','latam airlines':'LA','avianca':'AV','copa airlines':'CM',
 'aeromexico':'AM','caribbean airlines':'BW'};
function normalizeFlightNumber(v){
  return (v||'').toUpperCase().replace(/[\s-]+/g,'');
}
function airlineCode(value){
  var v=(value||'').trim();
  var m=v.match(/\b([A-Z0-9]{2})\s*$/);
  if(m&&/[A-Z]/.test(m[1]))return m[1];
  return AIRLINE_CODES[norm(v.replace(/\s+[A-Z0-9]{2}$/,''))]||'';
}
window.BuddyRideFlight={
  normalize:normalizeFlightNumber,
  valid:function(v){return /^[A-Z0-9]{2}\d{1,4}[A-Z]?$/.test(normalizeFlightNumber(v))},
  combined:function(airline,number){
    var name=(airline||'').trim().replace(/\s+[A-Z0-9]{2}$/,'');
    var num=normalizeFlightNumber(number);
    return [name,num].filter(Boolean).join(' ');
  }
};
(function(){
  var airline=document.querySelector('#rideForm [name="flight"]');
  var number=document.querySelector('#rideForm [name="flightNumber"]');
  if(!airline||!number)return;
  function prefill(){
    var code=airlineCode(airline.value);
    /* Prefill the code only when empty. Never overwrite a typed number. */
    if(code&&!number.value.trim())number.value=code;
  }
  airline.addEventListener('change',prefill);
  airline.addEventListener('blur',prefill);
  number.addEventListener('blur',function(){
    number.value=normalizeFlightNumber(number.value);
    number.dispatchEvent(new Event('change',{bubbles:true}));
  });
  number.addEventListener('input',function(){
    var field=number.closest('.field');if(field)field.classList.remove('invalid');
  });
})();
})();
