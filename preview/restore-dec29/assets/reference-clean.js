/* Reference clean icons for every form, Raphael Dec 29 13:13 Toronto.
   Adds a black outline icon to any form field that does not have one yet,
   so settlement, partner and vacancy match the ride and volunteer forms.
   Existing icons and flag chips are left untouched. */
(function(){
function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var I={
 user:svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
 mail:svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
 phone:svg('<path d="M21 12a9 9 0 1 1-16.6 4.6L3 21l4.5-1.3A9 9 0 0 1 21 12z"/>'),
 pin:svg('<path d="M12 21s-6.5-5.4-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="11" r="2.5"/>'),
 cap:svg('<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>'),
 brief:svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'),
 cal:svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
 clock:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 globe:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>'),
 plane:svg('<path d="M2.5 19h19"/><path d="M10.5 13.5 3 11l1.5-1.5L11 11l4.5-6.5c.8-1.2 3-.5 2.7 1L16 12l4 1.5L18.5 15l-4.5-1-2 4-1.5-.5z"/>'),
 chat:svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
 home:svg('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>'),
 heart:svg('<path d="M12 21s-7-4.6-9.5-9C.8 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.2 8.5 21.5 12 19 16.4 12 21 12 21z"/>'),
 users:svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1.2-3.4 3.6-5 6.5-5s5.3 1.6 6.5 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6.5M18.5 15.3c1.6.8 2.7 2.3 3.4 4.7"/>'),
 bag:svg('<rect x="5" y="8" width="14" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
 star:svg('<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8z"/>'),
 link:svg('<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
 building:svg('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>'),
 check:svg('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>'),
 doc:svg('<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4M9 12h6M9 16h6"/>')
};
function iconFor(el){
 var n=(el.name||el.id||'').toLowerCase(),t=(el.type||'').toLowerCase();
 if(/airport|flight/.test(n))return I.plane;
 if(/univers|school|level/.test(n))return I.cap;
 if(/country|continent|language/.test(n))return I.globe;
 if(/email/.test(n)||t==='email')return I.mail;
 if(/whatsapp|phone|emergency.*number/.test(n)||t==='tel')return I.phone;
 if(/date/.test(n)||t==='date')return I.cal;
 if(/time|timezone|weekly/.test(n)||t==='time')return I.clock;
 if(/city|province|state|postal|zip|destination|arrival/.test(n))return I.pin;
 if(/address|dropoff|home|housing/.test(n))return I.home;
 if(/role|job|capacity|organization|organisation|partner|timeline/.test(n))return I.brief;
 if(/passenger|people|reach/.test(n))return I.users;
 if(/luggage|carry|bag/.test(n))return I.bag;
 if(/special|need|welfare|health/.test(n))return I.heart;
 if(/rate|rating|skill/.test(n))return I.star;
 if(/cv|portfolio|website|link/.test(n)||t==='url')return I.link;
 if(/experience|why|offer|describe|message|note/.test(n))return I.doc;
 if(/name|contact/.test(n))return I.user;
 if(/mode|online|person/.test(n))return I.chat;
 if(/check|consent/.test(n))return I.check;
 return I.doc;
}
document.querySelectorAll('#rideForm .field,#settlementForm .field,#volunteerForm .field,#partnerForm .field,#vacancyForm .field').forEach(function(field){
 if(field.querySelector('.field-icon'))return;
 var el=field.querySelector('input:not([type=hidden]):not([type=checkbox]),select,textarea');
 if(!el)return;
 field.classList.add('has-icon');
 var icon=document.createElement('span');icon.className='field-icon';icon.setAttribute('aria-hidden','true');
 icon.innerHTML=iconFor(el);field.appendChild(icon);
});
})();
