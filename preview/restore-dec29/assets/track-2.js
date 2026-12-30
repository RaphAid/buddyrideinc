const stages=[
{title:"Ride booked",head:"We received your request",text:"BuddyRide is matching a driver and welfare buddy for your arrival.",map:"Request received",eta:"Booked",etaLabel:"matching your buddy",flight:"Scheduled",gate:"To confirm",car:.02,plane:.18,email:"Automated request received email: progress shows Request received and under review. No live tracking link yet"},
{title:"Driver assigned",head:"Your driver and welfare buddy are confirmed",text:"Names, meeting point and contact details are shared privately by email.",map:"Driver and welfare confirmed",eta:"Confirmed",etaLabel:"pickup team ready",flight:"On time",gate:"To confirm",car:.08,plane:.34,email:"Approved email: progress updated. Secure tracking link shared when travel day is due, student cc driver, welfare and coordinators"},
{title:"Driver en route",head:"Driver en route to the airport",text:"Your driver left on time. Your welfare buddy can see the same trip progress.",map:"Driver heading to YUL",eta:"18 min",etaLabel:"driver to airport",flight:"In the air",gate:"To confirm",car:.28,plane:.58,email:"Driver en route: all parties updated"},
{title:"Flight landed",head:"Your flight has landed",text:"Take your time through immigration and baggage. Call your driver when you reach arrivals.",map:"Flight landed at YUL",eta:"Landed",etaLabel:"meet at arrivals",flight:"Landed",gate:"Arrivals",car:.48,plane:.92,email:"Have you landed: call driver first, WhatsApp second"},
{title:"Met at arrivals",head:"You met your BuddyRide team",text:"Welcome to Canada. Your driver and welfare buddy will help with your bags.",map:"Met at arrivals",eta:"Met",etaLabel:"welcome to Canada",flight:"Arrived",gate:"Arrivals",car:.55,plane:1,email:"Met at arrivals: family and team updated"},
{title:"On the road",head:"On the road to your new home",text:"Family can follow the trip progress without seeing your exact home address.",map:"On the road home",eta:"24 min",etaLabel:"to new home",flight:"Arrived",gate:"Arrivals",car:.76,plane:1,email:"On the road: live trip link included"},
{title:"Arrived home",head:"Arrived safely",text:"Driver location sharing has stopped. Welcome email and first week checklist are on the way.",map:"Arrived safely",eta:"Arrived",etaLabel:"location sharing stopped",flight:"Arrived",gate:"Arrivals",car:.98,plane:1,email:"Arrived safely: welcome and thank you emails sent once"},
{title:"Settled",head:"Settlement guidance started",text:"Book housing, phone and bank, SIN, university registration, transit, groceries and community help with your settlement guide.",map:"Settled, first week started",eta:"Settled",etaLabel:"settlement slots open",flight:"Arrived",gate:"Arrivals",car:1,plane:1,email:"Settlement next steps: student cc driver, welfare and coordinators"}
];
let stage=2,timer=null;
const $=id=>document.getElementById(id),route=$('route'),done=$('routeDone'),car=$('car'),plane=$('plane');
const routeLen=route.getTotalLength();
function pointAt(p){return route.getPointAtLength(Math.max(0,Math.min(1,p))*routeLen)}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function render(){
 const s=stages[stage];
 $('statusTitle').textContent=s.head;$('statusText').textContent=s.text;$('mapTitle').textContent=s.map;
 $('etaNum').textContent=s.eta;$('etaLabel').textContent=s.etaLabel;$('flightStatus').textContent=s.flight;$('gate').textContent=s.gate;
 $('stageCount').textContent='Step '+(stage+1)+' of 8';$('progressBar').style.width=((stage+1)/8*100)+'%';
 $('nextBtn').textContent=stage===7?'Trip complete':'Preview next step: '+stages[stage+1].title;
 const cp=pointAt(s.car);car.setAttribute('transform','translate('+cp.x+' '+cp.y+')');
 const pp={x:120+620*s.plane,y:110-55*Math.sin(s.plane*Math.PI)};plane.setAttribute('transform','translate('+pp.x+' '+pp.y+')');
 done.style.strokeDasharray=(s.car*routeLen)+' '+routeLen;
 $('timeline').innerHTML=stages.map((x,i)=>'<li class="'+(i<stage?'done':i===stage?'now':'')+'"><span class="dot">'+(i<stage?'✓':i+1)+'</span><div><b>'+x.title+'</b><span>'+x.text+'</span></div></li>').join('');
 $('emailLog').innerHTML=stages.slice(0,stage+1).map((x,i)=>'<li><span aria-hidden="true">✉</span><div><b>'+x.title+' email</b><span>'+x.email+'</span></div></li>').join('');
 if(stage>=6){$('driverShare').checked=false}
}
$('nextBtn').onclick=()=>{if(stage<7){stage++;render();toast(stages[stage].title+' email preview added')}else toast('Sample trip complete')};
$('resetBtn').onclick=()=>{clearInterval(timer);timer=null;$('playBtn').textContent='Play full trip';stage=0;$('driverShare').checked=true;render()};
$('playBtn').onclick=()=>{if(timer){clearInterval(timer);timer=null;$('playBtn').textContent='Play full trip';return}
 if(stage===7)stage=0;render();$('playBtn').textContent='Pause preview';
 timer=setInterval(()=>{if(stage<7){stage++;render()}else{clearInterval(timer);timer=null;$('playBtn').textContent='Play full trip';toast('Sample trip complete')}},1800)};
$('shareBtn').onclick=async()=>{const link=location.href.split('#')[0]+'#family-preview';
 try{await navigator.clipboard.writeText(link);toast('Family share link copied. Private links expire after arrival.')}
 catch(e){toast('Family share link ready in production with expiry and revoke.')}};
['driverShare','studentShare','familyShare'].forEach(id=>$(id).addEventListener('change',e=>toast(e.target.checked?'Sharing on. You can stop it any time.':'Sharing off. Location stops right away.')));

const messageRoutes={
'Flight delay':'<b>Email routing:</b> To your driver and welfare buddy. Cc Cephas Amoah, Derrick Kpakpo Allotey and Donald Bimpong. Francis Ala Adjetey is copied for Manitoba pickups.',
'Baggage':'<b>Email routing:</b> To your welfare buddy and driver. Cc Cephas Amoah, Derrick Kpakpo Allotey and Donald Bimpong. Francis Ala Adjetey is copied for Manitoba pickups.',
'Driver or meeting point':'<b>Email routing:</b> To your welfare buddy and Donald Bimpong in Operations. Cc your driver, Cephas Amoah and Derrick Kpakpo Allotey. Francis Ala Adjetey is copied for Manitoba pickups.',
'Welfare or settlement':'<b>Email routing:</b> To your welfare buddy and Derrick Kpakpo Allotey. Cc your driver, Cephas Amoah and Donald Bimpong. Francis Ala Adjetey is copied for Manitoba pickups.',
'Other inconvenience':'<b>Email routing:</b> To your driver and welfare buddy. Cc Cephas Amoah, Derrick Kpakpo Allotey and Donald Bimpong. Francis Ala Adjetey is copied for Manitoba pickups.'
};
const categoryInputs=[...document.querySelectorAll('input[name="messageCategory"]')];
function selectedCategory(){const picked=categoryInputs.find(input=>input.checked);return picked?picked.value:''}
function escapeHtml(value){return value.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function updateMessageTools(){
 const category=selectedCategory(),message=$('tripMessage').value.trim(),urgent=$('urgentMessage').checked;
 $('messageCount').textContent=$('tripMessage').value.length+' / 1000';
 if(category)$('routingPreview').innerHTML=messageRoutes[category]+(urgent?' <b>Marked urgent.</b>':'');
 const whatsappText='Hello BuddyRide, I need to send an update about my pickup.'+(category?' Category: '+category+'.':'')+(message?' '+message:'')+(urgent?' This is urgent.':'');
 $('whatsappBtn').href='https://wa.me/15146380643?text='+encodeURIComponent(whatsappText);
}
categoryInputs.forEach(input=>input.addEventListener('change',updateMessageTools));
$('tripMessage').addEventListener('input',updateMessageTools);
$('urgentMessage').addEventListener('change',updateMessageTools);
$('replyMethod').addEventListener('change',updateMessageTools);
$('tripMessageForm').addEventListener('submit',event=>{
 event.preventDefault();
 const category=selectedCategory(),message=$('tripMessage').value.trim(),error=$('messageError');
 let problem='';
 if(!category)problem='Please choose what happened, for example Flight delay or Baggage.';
 else if(message.length<10)problem='Please write a short update of at least 10 characters so the team knows how to help.';
 if(problem){error.textContent=problem;error.classList.add('show');error.scrollIntoView({behavior:'smooth',block:'center'});return}
 error.textContent='';error.classList.remove('show');
 const urgent=$('urgentMessage').checked,reply=$('replyMethod').value;
 const reference='MSG-'+Math.random().toString(36).slice(2,8).toUpperCase();
 $('messageLog').innerHTML='<li><b>Ready to send: '+escapeHtml(category)+(urgent?' (urgent)':'')+'</b>'+escapeHtml(message)+'<br>Reply by '+escapeHtml(reply)+'. Reference '+reference+'. Press Send in WhatsApp to reach the team.</li>'+$('messageLog').innerHTML;
 toast('Opening WhatsApp with your update filled in. Press Send there.');
 window.open($('whatsappBtn').href,'_blank','noopener');
 $('tripMessage').value='';$('urgentMessage').checked=false;updateMessageTools();
});
updateMessageTools();
render();
