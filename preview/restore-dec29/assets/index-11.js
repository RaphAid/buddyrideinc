(function(){
 function setup(btnId,bodyId,openDefault){
  var b=document.getElementById(btnId),body=document.getElementById(bodyId);if(!b||!body)return;
  function set(open){body.hidden=!open;b.setAttribute('aria-expanded',open?'true':'false');}
  set(openDefault);
  b.addEventListener('click',function(){set(body.hidden);});
  return set;
 }
 var setters={
  rideForm:setup('rideToggle','rideBody',true),
  settlementForm:setup('settlementToggle','settlementBody',false),
  volunteerForm:setup('volunteerToggle','volunteerBody',false),
  partnerForm:setup('partnerToggle','partnerBody',false)
 };
 function openForHash(){
  var h=(location.hash||'').slice(1);
  if(setters[h])setters[h](true);
  if(h==='settlement'&&setters.settlementForm)setters.settlementForm(true);
  if(h==='volunteer'&&setters.volunteerForm)setters.volunteerForm(true);
  if(h==='partner'&&setters.partnerForm)setters.partnerForm(true);
 }
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="#"]');if(!a)return;
  var h=a.getAttribute('href').split('#')[1];
  if(setters[h])setters[h](true);
 });
 window.addEventListener('hashchange',openForHash);openForHash();
})();
