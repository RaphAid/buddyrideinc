var roles=[
{t:"Super Admin",w:"Raphael Aidoo · Founder and President",d:"Full oversight, invites, roles, security settings and audit log. Exports and deletions still need fresh confirmation and a reason.",s:["All cities","Roles and invites","Audit log"],n:["Step up to export"]},
{t:"Operations",w:"Donald Bimpong · Operations Lead",d:"Ride requests, driver and welfare assignment, confirmation and reminder emails, operations reporting.",s:["All cities","Rides","Assign"],n:["No role changes"]},
{t:"Volunteer Coordinator",w:"Cephas Amoah",d:"Volunteer applications, approvals, availability and portfolios. Final volunteer decisions with Operations.",s:["Volunteers","Approve","Availability"],n:["No ride decisions"]},
{t:"Welfare",w:"Derrick Kpakpo Allotey · Benedicta N Biyimba",d:"Welcome and settlement guidance for assigned students, welfare check ins and Journey Pass follow up.",s:["Assigned students","Settlement","Welcome mail"],n:["No exports"]},
{t:"Regional Coordinator",w:"Francis Ala Adjetey · Manitoba",d:"Winnipeg and Manitoba pickups end to end, inside Manitoba scope only. Other cities are not visible.",s:["Manitoba only","Winnipeg","Assign local team"],n:["No other cities"]},
{t:"Facilitator, limited",w:"Emma Kwarteng · assigned pickups only",d:"Sees only students and pickups explicitly assigned to her. No browsing the full list.",s:["Assigned only","Pickup details"],n:["No browse","No export"]}
];
var list=document.getElementById('rolelist'),panel=document.getElementById('rolepanel');
function showRole(i){
 document.querySelectorAll('.rolebtn').forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false')});
 var r=roles[i];
 panel.innerHTML='<h3>'+r.t+'</h3><p class="who">'+r.w+'</p><p>'+r.d+'</p><div class="scope">'+r.s.map(function(x){return '<span>'+x+'</span>'}).join('')+r.n.map(function(x){return '<span class="no">'+x+'</span>'}).join('')+'</div>';
}
roles.forEach(function(r,i){var b=document.createElement('button');b.className='rolebtn';b.setAttribute('role','tab');b.innerHTML='<b>'+r.t+'</b><span>'+r.w+'</span>';b.onclick=function(){showRole(i)};list.appendChild(b)});
showRole(0);
var toast=document.getElementById('toast'),tt=document.getElementById('toast-text'),timer;
document.querySelectorAll('[data-mock]').forEach(function(el){el.addEventListener('click',function(){tt.textContent=el.getAttribute('data-mock')+' is not wired up here. No credentials are collected.';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){toast.classList.remove('show')},3600)})});
var boxes=[].slice.call(document.querySelectorAll('.mfa input'));
boxes.forEach(function(box,i){
 box.addEventListener('input',function(){var v=box.value.replace(/\D/g,'');
  if(v.length>1){v.split('').slice(0,6).forEach(function(d,j){if(boxes[j])boxes[j].value=d});boxes[Math.min(v.length,6)-1].focus();return}
  box.value=v;if(v&&i<5)boxes[i+1].focus()});
 box.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!box.value&&i>0)boxes[i-1].focus()});
});
