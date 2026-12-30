/* Partner + settlement selection cards, Raphael Dec 29 13:14 Toronto.
   Values and field names unchanged. Adds icon, clear subtitle, check circle,
   selected count, and a Canada flag on settlement city. */
(function(){
function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var I={
 cap:svg('<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>'),
 users:svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1.2-3.4 3.6-5 6.5-5s5.3 1.6 6.5 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6.5M18.5 15.3c1.6.8 2.7 2.3 3.4 4.7"/>'),
 heart:svg('<path d="M12 21s-7-4.6-9.5-9C.8 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.2 8.5 21.5 12 19 16.4 12 21 12 21z"/>'),
 plane:svg('<path d="M2.5 19h19"/><path d="M10.5 13.5 3 11l1.5-1.5L11 11l4.5-6.5c.8-1.2 3-.5 2.7 1L16 12l4 1.5L18.5 15l-4.5-1-2 4-1.5-.5z"/>'),
 home:svg('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>'),
 phone:svg('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),
 card:svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'),
 doc:svg('<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4M9 12h6M9 16h6"/>'),
 bus:svg('<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M8 21l1.5-4M16 21l-1.5-4"/><circle cx="8" cy="14" r=".5"/><circle cx="16" cy="14" r=".5"/>'),
 cart:svg('<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.5a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/>'),
 chat:svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
 gift:svg('<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>'),
 wheel:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M3.5 16l6-2.5M20.5 16l-6-2.5"/>'),
 mega:svg('<path d="m3 11 14-6v14L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.5"/>'),
 send:svg('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
 chart:svg('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),
 dots:svg('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>'
};
var META={
 /* partner capacities: [icon, subtitle] */
 'Universities and colleges':[I.cap,'Student referrals, orientation welcome, official recognition'],
 'Student associations and cultural groups':[I.users,'Referrals, volunteers and community events'],
 'Churches and community groups':[I.heart,'Welcome, community and volunteers'],
 'Airport welcome':[I.plane,'Greeters, meeting point and signage'],
 'Settlement guidance':[I.doc,'SIN, bank, phone and transit sessions, mentors'],
 'Housing support':[I.home,'Listings, short stay and landlord referrals'],
 'Phone, bank, transit and groceries':[I.card,'Student offers and everyday essentials'],
 'Funding and sponsorship':[I.gift,'Fuel, welcome kits, grants and in-kind support'],
 'Volunteers and drivers':[I.wheel,'Recruit drivers and welfare buddies'],
 'Media and publicity':[I.mega,'Stories, social and campus media'],
 'Student referrals':[I.send,'Send students to BuddyRide, receive referrals from us'],
 'Research and impact':[I.chart,'Surveys and program evaluation'],
 'Other':[I.dots,'Tell us in the offer box below'],
 /* settlement help */
 'Housing and move in':[I.home,'Lease basics, keys, utilities, mail and moving in'],
 'Phone and bank':[I.phone,'Phone plan and student bank account'],
 'SIN and Service Canada':[I.doc,'Social Insurance Number at Service Canada'],
 'Transit and winter clothing':[I.bus,'Transit pass, routes and winter clothing'],
 'Health and insurance basics':[I.heart,'School health plan, insurance basics and finding care'],
 'Groceries and essentials':[I.cart,'Groceries and everyday essentials near home'],
 'University registration, campus ID and student email':[I.cap,'Registration, campus ID, student email and campus offices'],
 'Local orientation and community':[I.users,'Neighbourhood orientation and community connections'],
 'Budgeting and safety from scams':[I.card,'First month budget and spotting newcomer scams'],
 'Family, school and childcare':[I.users,'If applicable, school, childcare and family supports'],
 'Other':[I.dots,'Type your exact need below']
};
var HEADINGS={
 settlementForm:['What do you need help with?','Pick all that fit. Your settlement guide confirms one date with you, your driver and your welfare buddy.'],
 partnerForm:['How can you partner?','Pick all that fit. Then tell us your offer and timeline below.']
};
['settlementForm','partnerForm'].forEach(function(id){
 var form=document.getElementById(id); if(!form)return;
 var grid=form.querySelector('.choice-grid'); if(!grid)return;
 /* heading row replaces the plain line above the grid */
 var prev=grid.previousElementSibling;
 var head=document.createElement('div');head.className='ps-heading';
 head.innerHTML='<h4></h4><span class="ps-count" role="status">None selected</span>';
 head.querySelector('h4').textContent=HEADINGS[id][0];
 var sub=document.createElement('p');sub.className='ps-sub';sub.textContent=HEADINGS[id][1];
 if(prev&&prev.tagName==='P'){prev.replaceWith(head);}else{grid.before(head);}
 head.after(sub);
 var count=head.querySelector('.ps-count');
 function refresh(){
   var n=grid.querySelectorAll('input:checked').length;
   count.textContent=n===0?'None selected':(n===1?'1 selected':n+' selected');
 }
 grid.querySelectorAll('.choice').forEach(function(label){
   var input=label.querySelector('input'); if(!input)return;
   var title=(label.textContent||'').trim();
   var meta=META[input.value]||[I.dots,''];
   label.textContent='';
   label.appendChild(input);
   var ico=document.createElement('span');ico.className='ps-ico';ico.setAttribute('aria-hidden','true');ico.innerHTML=meta[0];
   var txt=document.createElement('span');txt.className='ps-txt';
   var b=document.createElement('b');b.textContent=title;txt.appendChild(b);
   if(meta[1]){var s=document.createElement('small');s.textContent=meta[1];txt.appendChild(s);}
   var chk=document.createElement('span');chk.className='ps-check';chk.setAttribute('aria-hidden','true');chk.innerHTML=I.check;
   label.append(ico,txt,chk);
   input.addEventListener('change',refresh);
 });
 var otherInput=grid.querySelector('input[value="Other"]');
 var otherWrap=form.querySelector('#otherHelpWrap');
 var otherText=otherWrap?otherWrap.querySelector('input[name="otherHelp"]'):null;
 function syncOther(){if(!otherWrap||!otherInput)return;var on=otherInput.checked;otherWrap.hidden=!on;if(otherText){otherText.required=on;if(on)setTimeout(function(){otherText.focus()},50)}}
 if(otherInput&&otherWrap){otherInput.addEventListener('change',syncOther);syncOther()}
 refresh();
});
/* Canada flag on settlement city when a Canadian city is chosen */
var city=document.querySelector('#settlementForm select[name="city"]');
if(city){
 var flag=document.createElement('span');flag.className='ps-flag';flag.hidden=true;flag.setAttribute('aria-hidden','true');
 flag.innerHTML='<svg viewBox="0 0 60 30"><rect width="60" height="30" fill="#fff"/><rect width="15" height="30" fill="#d80621"/><rect x="45" width="15" height="30" fill="#d80621"/><path fill="#d80621" d="M30 6l1.8 4.2 3-1.8-1.2 3.8 3.9-.6-2.7 3 2.2 1.2-4.3.9.8 3.3-3.5-2.2-3.5 2.2.8-3.3-4.3-.9 2.2-1.2-2.7-3 3.9.6-1.2-3.8 3 1.8z"/></svg>';
 city.before(flag);
 function showFlag(){flag.hidden=!(city.value&&city.value!=='Online'&&city.value!=='Other');}
 city.addEventListener('change',showFlag);showFlag();
}
})();
