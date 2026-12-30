/* Clean icon family, Raphael Dec 30 09:10 Toronto.
   Flaticon style inspiration only. No Flaticon assets copied or hotlinked.
   Original inline SVG paths in a Lucide and Tabler style outline family,
   stroke 1.9, round caps and joins. Local only, CSP safe, no emoji icons.
   Footer social brand logos and BuddyRide logo are untouched. */
(function(){
function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>'}
var I={
user:svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.4-5.4 7-5.4s6.2 1.8 7 5.4"/>'),
users:svg('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.7-3.2 2.8-4.8 5.5-4.8s4.8 1.6 5.5 4.8"/><path d="M15.5 5.8a3.2 3.2 0 0 1 0 5.9M17.8 15c1.5.7 2.4 2.1 2.8 4.5"/>'),
mail:svg('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 5.5 8-5.5"/>'),
mailCheck:svg('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 5.5 8-5.5"/>'),
chat:svg('<path d="M20 11.5a8 8 0 0 1-11.6 7.2L4 20l1.4-4.2A8 8 0 1 1 20 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>'),
phone:svg('<path d="M5.5 4h3l1.5 4.5-2 1.8a12.5 12.5 0 0 0 5.7 5.7l1.8-2L20 15.5v3a2 2 0 0 1-2.2 2C10.5 19.7 4.3 13.5 3.5 6.2A2 2 0 0 1 5.5 4z"/>'),
globe:svg('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.3 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.3-3.5-8.5s1.2-6.1 3.5-8.5z"/>'),
languages:svg('<path d="M4 6h9M8.5 4v2c0 4-2 7.5-5 9.5M6 9.5c1.2 2.8 3.4 5 6.2 6.5"/><path d="m13 20 4.5-9L22 20M14.8 16.5h5.4"/>'),
planeLanding:svg('<path d="M3 20h18"/><path d="M10.8 15.2 4 12.8l1.2-2 6.6 1.3 3.9-5.6a1.9 1.9 0 0 1 3.1 2.1L16.4 13l3.9 1.4-1.4 2-4.2-1.2-1.9 3.4-1.9-.6z"/>'),
plane:svg('<path d="M10.5 13.5 3.5 11l1.4-1.6L11 11l4.4-6.3a1.9 1.9 0 0 1 3 2.3L16 12l4.2 1.5L18.7 15l-4.4-1.1-2 4-1.6-.5z"/>'),
cap:svg('<path d="m12 4.5 9.5 4.5L12 13.5 2.5 9z"/><path d="M6.5 11.3v4.2c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-4.2M21.5 9v4.5"/>'),
building:svg('<rect x="5.5" y="3.5" width="13" height="17" rx="1.5"/><path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2M10.5 20.5v-3h3v3"/>'),
level:svg('<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>'),
calendar:svg('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
clock:svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
ticket:svg('<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v2a2.5 2.5 0 0 0 0 5v2a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-2a2.5 2.5 0 0 0 0-5z"/><path d="M14 6v2M14 11v2M14 16v2"/>'),
hash:svg('<path d="M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h16M3.5 15h16"/>'),
luggage:svg('<rect x="5" y="8" width="14" height="12" rx="2.5"/><path d="M9.5 8V6.5A2.5 2.5 0 0 1 12 4a2.5 2.5 0 0 1 2.5 2.5V8M9.5 12v5M14.5 12v5"/>'),
backpack:svg('<path d="M7 21v-9a5 5 0 0 1 10 0v9"/><path d="M5 21h14M9.5 12h5v4h-5zM10 7.5a2 2 0 0 1 4 0"/>'),
pin:svg('<path d="M12 21s-6.5-5.3-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11C18.5 15.7 12 21 12 21z"/><circle cx="12" cy="11" r="2.4"/>'),
home:svg('<path d="m3.5 11 8.5-7.5L20.5 11"/><path d="M5.5 9.5V20h13V9.5M10 20v-5h4v5"/>'),
shield:svg('<path d="M12 3.5 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6z"/><path d="m9 11.8 2.2 2.2 4-4.2"/>'),
heart:svg('<path d="M12 20.5S4.8 15.8 3 11.3C1.9 8.5 3.8 5.5 6.8 5.5c2 0 3.7 1.1 5.2 3 1.5-1.9 3.2-3 5.2-3 3 0 4.9 3 3.8 5.8-1.8 4.5-9 9.2-9 9.2z"/>'),
briefcase:svg('<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M8.5 7.5V6A2.5 2.5 0 0 1 11 3.5h2A2.5 2.5 0 0 1 15.5 6v1.5M3 13h18"/>'),
sparkles:svg('<path d="M11 4.5 12.3 8 16 9.3l-3.7 1.3L11 14.5 9.7 10.6 6 9.3 9.7 8z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 15.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/>'),
star:svg('<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>'),
link:svg('<path d="M10 14.5a4.5 4.5 0 0 0 6.4 0l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 9.5a4.5 4.5 0 0 0-6.4 0L4.8 12.3a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/>'),
doc:svg('<path d="M6.5 3h7l4 4v14h-11z"/><path d="M13.5 3v4h4M9.5 12h5M9.5 15.5h5"/>'),
bank:svg('<path d="m3.5 9 8.5-5.5L20.5 9M5 9v9M9.7 9v9M14.3 9v9M19 9v9M3.5 20.5h17M3.5 18h17"/>'),
idCard:svg('<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16.5c.6-1.6 1.5-2.3 2.5-2.3s1.9.7 2.5 2.3M14 9.5h4.5M14 13h4.5"/>'),
bus:svg('<rect x="4.5" y="3.5" width="15" height="14" rx="2.5"/><path d="M4.5 11h15M8 21l1.3-3.5M16 21l-1.3-3.5"/><circle cx="8.2" cy="14.2" r=".4" fill="currentColor"/><circle cx="15.8" cy="14.2" r=".4" fill="currentColor"/>'),
basket:svg('<path d="m6 9 3.5-5M18 9l-3.5-5M3.5 9h17l-1.6 10a2 2 0 0 1-2 1.7H7.1a2 2 0 0 1-2-1.7z"/><path d="M9 13v4M12 13v4M15 13v4"/>'),
smartphone:svg('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
handshake:svg('<path d="m8.5 12.5 3 3a2 2 0 0 0 2.8 0l1.2-1.2"/><path d="M3.5 8.5 8 5l4 3 4-3 4.5 3.5-3.8 5.2a2.4 2.4 0 0 1-3.4.3l-1-.9-2.8 2.8a2.4 2.4 0 0 1-3.4 0L3.5 12z"/>'),
check:svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
checkCircle:svg('<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.3 2.4 2.4 4.6-5"/>'),
chevron:svg('<path d="m6 9.5 6 6 6-6"/>'),
expand:svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
collapse:svg('<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>'),
menu:svg('<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>'),
close:svg('<path d="m6 6 12 12M18 6 6 18"/>'),
search:svg('<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.8-4.8"/>'),
pause:svg('<path d="M9 5v14M15 5v14"/>'),
play:svg('<path d="M8 5.5v13l10-6.5z"/>'),
arrowUp:svg('<path d="M12 20V5M6 11l6-6 6 6"/>'),
car:svg('<path d="M5 16.5 6.5 10A2 2 0 0 1 8.4 8.5h7.2A2 2 0 0 1 17.5 10L19 16.5"/><path d="M4 16.5h16v3h-2.5v-1.5h-11V19.5H4z"/><circle cx="7.5" cy="13.8" r=".4" fill="currentColor"/><circle cx="16.5" cy="13.8" r=".4" fill="currentColor"/>'),
gift:svg('<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v8.5h13V12M12 8v12.5M12 8a2.8 2.8 0 1 1 2.8-2.8C14.8 7.2 12 8 12 8zM12 8a2.8 2.8 0 1 0-2.8-2.8C9.2 7.2 12 8 12 8z"/>'),
megaphone:svg('<path d="m3.5 11 13.5-5.5v13L3.5 13z"/><path d="M7 13.2V17a2 2 0 0 0 4 0v-2.6M20.5 9.5a4 4 0 0 1 0 5"/>'),
send:svg('<path d="m21 3-6.5 18-3.8-7.7L3 9.5z"/><path d="M21 3 10.7 13.3"/>'),
chart:svg('<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>'),
dots:svg('<circle cx="5" cy="12" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="19" cy="12" r="1.1" fill="currentColor"/>'),
steering:svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.4"/><path d="M12 3.5v6.1M4.3 15.5l5.6-2.2M19.7 15.5l-5.6-2.2"/>'),
wallet:svg('<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h12v3"/><path d="M4 7.5v9A2.5 2.5 0 0 0 6.5 19H20v-9H6.5A2.5 2.5 0 0 1 4 7.5z"/><circle cx="16.5" cy="14.5" r=".6" fill="currentColor"/>'),
video:svg('<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3"/>'),
book:svg('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 18V4.5M19 18H6.5A1.5 1.5 0 0 0 5 19.5"/>'),
snow:svg('<path d="M12 3v18M5 7l14 10M19 7 5 17M12 3l-2 2.5M12 3l2 2.5M12 21l-2-2.5M12 21l2-2.5"/>'),
route:svg('<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h.5"/>')
};
window.BuddyRideIcons=I;
function setIcon(el,name,cls){if(!el||!I[name])return;el.innerHTML='<span class="br-ico '+(cls||'')+'" aria-hidden="true">'+I[name]+'</span>'}
function fieldIcon(el){
 var n=(el.name||el.id||'').toLowerCase();
 var exact={fullname:'user',name:'user',contactname:'user',emergencyname:'shield',universityemail:'cap',email:'mail',whatsapp:'chat',phone:'chat',emergencynumber:'phone',fromcountry:'globe',language:'languages',airport:'planeLanding',university:'cap',school:'cap',level:'level',arrivalcity:'pin',provincestate:'pin',tocountry:'globe',destinationcheck:'checkCircle',universitycity:'pin',universitylocation:'building',continent:'globe',timezone:'clock',arrivaldate:'calendar',arrivaltime:'clock',flight:'plane',flightnumber:'ticket',passengers:'users',luggage:'luggage',carryon:'backpack',dropoffline1:'pin',dropoffline2:'home',dropoffcity:'pin',dropoffprovince:'pin',dropoffpostal:'hash',dropoffcountry:'globe',specialneeds:'heart',accessibility:'star',city:'pin',date:'calendar',time:'clock',mode:'video',weekly:'calendar',primaryrole:'briefcase',secondrole:'briefcase',role:'briefcase',contactrole:'briefcase',skills:'sparkles',organization:'building',orgtype:'building',websiteurl:'link',offer:'handshake',timeline:'calendar',reach:'users',cv:'doc',experience:'doc',why:'doc',description:'doc'};
 if(exact[n])return exact[n];
 if(/flightnumber/.test(n))return 'ticket';
 if(/airport/.test(n))return 'planeLanding';
 if(/flight|airline/.test(n))return 'plane';
 if(/univers|school/.test(n))return 'cap';
 if(/language/.test(n))return 'languages';
 if(/country|continent/.test(n))return 'globe';
 if(/email/.test(n))return 'mail';
 if(/whatsapp/.test(n))return 'chat';
 if(/phone|emergency/.test(n))return 'phone';
 if(/date/.test(n))return 'calendar';
 if(/time/.test(n))return 'clock';
 if(/passenger|people|reach/.test(n))return 'users';
 if(/luggage|bag/.test(n))return 'luggage';
 if(/address|dropoff|city|province|state|postal|zip/.test(n))return 'pin';
 if(/role|job|capacity|organization|partner/.test(n))return 'briefcase';
 if(/skill/.test(n))return 'sparkles';
 if(/cv|portfolio|website|link/.test(n))return 'link';
 if(/name|contact/.test(n))return 'user';
 return 'doc';
}
function cleanFields(){
 document.querySelectorAll('#rideForm .field,#settlementForm .field,#volunteerForm .field,#partnerForm .field,#vacancyForm .field').forEach(function(field){
  var el=field.querySelector('input:not([type=hidden]):not([type=checkbox]),select,textarea');if(!el)return;
  var icons=field.querySelectorAll(':scope > .field-icon');
  icons.forEach(function(ic,i){if(i>0)ic.remove()});
  var icon=icons[0];
  if(!icon){icon=document.createElement('span');icon.className='field-icon';icon.setAttribute('aria-hidden','true');field.appendChild(icon)}
  field.classList.add('has-icon');icon.innerHTML=I[fieldIcon(el)];
 });
}
function cleanCards(){
 var map={'Housing and move in':'home','Phone and bank':'smartphone','SIN and Service Canada':'idCard','Transit and winter clothing':'bus','Health and insurance basics':'heart','Groceries and essentials':'basket','University registration, campus ID and student email':'cap','Local orientation and community':'pin','Budgeting and safety from scams':'shield','Family, school and childcare':'users','Universities and colleges':'cap','Student associations and cultural groups':'users','Churches and community groups':'heart','Airport welcome':'planeLanding','Settlement guidance':'route','Housing support':'home','Phone, bank, transit and groceries':'basket','Funding and sponsorship':'gift','Volunteers and drivers':'steering','Media and publicity':'megaphone','Student referrals':'send','Research and impact':'chart','Other':'dots'};
 document.querySelectorAll('#settlement .cards .card .icon').forEach(function(el){
  var h=el.parentElement.querySelector('h3');var name=map[h?h.textContent.trim():'']||'checkCircle';el.innerHTML=I[name];el.setAttribute('aria-hidden','true');
 });
 document.querySelectorAll('.ps-ico').forEach(function(el){
  var label=el.closest('.choice');var input=label?label.querySelector('input'):null;
  var name=map[input?input.value:'']||'dots';el.innerHTML=I[name];
 });
 document.querySelectorAll('.ps-check').forEach(function(el){el.innerHTML=I.check});
}
function cleanChrome(){
 document.querySelectorAll('.chev,.how-chev,.br-chev,.footer-chevron,.city-explore .chev').forEach(function(el){el.innerHTML=I.chevron;el.setAttribute('aria-hidden','true')});
 document.querySelectorAll('.side-close').forEach(function(el){el.innerHTML=I.close});
 var pause=document.getElementById('pauseBtn');
 if(pause){pause.innerHTML=I.pause;pause.dataset.brIcon='pause';
  pause.addEventListener('click',function(){setTimeout(function(){var v=document.getElementById('heroVideo');var paused=v&&v.paused;pause.innerHTML=paused?I.play:I.pause;pause.setAttribute('aria-label',paused?'Play background video':'Pause background video')},0)});
 }
 document.querySelectorAll('.br-expand-btn').forEach(function(btn){
  function paint(){btn.innerHTML=btn.getAttribute('aria-expanded')==='true'?I.collapse:I.expand}
  paint();btn.addEventListener('click',function(){setTimeout(paint,0)});
 });
 document.querySelectorAll('.br-to-top').forEach(function(el){el.innerHTML=I.arrowUp});
 var badges=document.querySelectorAll('.safety-badge');
 var badgeIcons=['checkCircle','shield','route'];
 badges.forEach(function(el,i){var text=el.textContent.replace(/^[^A-Za-z]+/,'').trim();el.innerHTML='<span class="br-ico" aria-hidden="true">'+I[badgeIcons[i]||'checkCircle']+'</span>'+text});
 var flow=document.querySelectorAll('.flow-dot');
 var flowIcons=['planeLanding','home','checkCircle'];
 flow.forEach(function(el,i){var num=el.querySelector('.flow-num');var old=el.querySelector('svg');if(old)old.remove();var s=document.createElement('span');s.className='br-ico';s.setAttribute('aria-hidden','true');s.innerHTML=I[flowIcons[i]];el.insertBefore(s,num||null)});
 var search=document.querySelector('.search');
 if(search&&!search.closest('.learn-search-wrap')){
  var wrap=document.createElement('div');wrap.className='learn-search-wrap';search.parentNode.insertBefore(wrap,search);wrap.appendChild(search);
  var s=document.createElement('span');s.className='br-ico';s.setAttribute('aria-hidden','true');s.innerHTML=I.search;wrap.appendChild(s);
 }
 var chipIcons={all:'sparkles',pgwp:'doc',tax:'wallet',winter:'snow',settlement:'home',about:'heart'};
 document.querySelectorAll('.chip[data-cat]').forEach(function(el){
  if(el.querySelector('.br-ico'))return;var s=document.createElement('span');s.className='br-ico';s.setAttribute('aria-hidden','true');s.innerHTML=I[chipIcons[el.dataset.cat]||'dots'];el.insertBefore(s,el.firstChild);
 });
 document.querySelectorAll('.entry-choice').forEach(function(el){
  if(el.querySelector('.br-ico'))return;var s=document.createElement('span');s.className='br-ico';s.setAttribute('aria-hidden','true');
  s.innerHTML=I[el.dataset.entryPick==='admin'?'shield':'cap'];el.insertBefore(s,el.firstChild);
 });
 /* Track preview glyphs */
 document.querySelectorAll('.round').forEach(function(el){
  var label=(el.getAttribute('aria-label')||'').toLowerCase();
  el.innerHTML=label.indexOf('call')>-1?I.phone:I.mail;
 });
}
function clean(){cleanFields();cleanCards();cleanChrome()}
clean();
/* Late injected selection cards, entry overlay, back to top and suggestions */
var mo=new MutationObserver(function(muts){
 var need=false;
 muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&(n.querySelector&&n.querySelector('.ps-ico,.entry-choice,.br-to-top,.field-icon')||n.classList&&(n.classList.contains('ps-ico')||n.classList.contains('entry-overlay')||n.classList.contains('br-to-top'))))need=true})});
 if(need){mo.disconnect();clean();mo.observe(document.body,{childList:true,subtree:true})}
});
if(document.body)mo.observe(document.body,{childList:true,subtree:true});
})();
