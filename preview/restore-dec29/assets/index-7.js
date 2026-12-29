document.querySelectorAll('#settlementForm,#volunteerForm').forEach(function(form){
 form.addEventListener('submit',async function(e){e.preventDefault();
  var terms=form.querySelector('input[name=termsConsent],input[name=consent]');var msg=form.querySelector('.form-msg');
  if(terms&&!terms.checked){msg.classList.add('show');msg.textContent='Please agree to the BuddyRide terms and conditions. Your request cannot be made without agreement. Media consent is optional.';terms.focus();terms.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(!form.checkValidity()){form.reportValidity();return}
  var fd=new FormData(form);var data={};fd.forEach(function(v,k){if(data[k]!==undefined){data[k]=[].concat(data[k],v)}else{data[k]=v}});
  var media=form.querySelector('input[name=mediaConsent]');data.mediaConsent=!!(media&&media.checked);
  var isVol=form.id==='volunteerForm';
  if(isVol){data.termsConsent=true;data.days=[].concat(data.days||[]).join(', ')}else{data.termsConsent=true;data.help=[].concat(data.help||[])}
  var btn=form.querySelector('button[type=submit]');if(btn){btn.disabled=true}
  msg.classList.add('show');msg.textContent='Sending...';
  try{
   var r=await fetch(isVol?'/api/volunteer':'/api/settlement',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
   var j=await r.json().catch(function(){return{}});
   if(!r.ok||!j.ok)throw new Error(j.error||'We could not send this. Please email buddyrideinc@gmail.com.');
   if(j.preview){msg.innerHTML='Preview success. This preview has no live backend, so nothing was sent or saved. On buddyride.org this same form sends directly. Reference <b>PREVIEW-ONLY</b>.';}else if(j.mode==='direct'){
    msg.innerHTML=(j.duplicate?'We already have this exact submission, so we did not add a duplicate. ':'Received. ')+'Reference <b>'+j.reference+'</b>. '+(isVol?'Cephas or Donald reviews volunteer applications.':'The team will confirm one date with you, your driver, welfare buddy and settlement guide.')+' We will email <b>'+j.effectiveEmail+'</b>, please check inbox and spam.';
   }else if(isVol){
    msg.innerHTML='Almost done, one last tap. Reference <b>'+j.reference+'</b>. We opened your completed BuddyRide volunteer form in a new tab. Press <b>Submit</b> there and your application lands in our system for Cephas or Donald to review. <a href="'+j.fallbackUrl+'" target="_blank" rel="noopener"><b>Open the form again</b></a>';
    window.open(j.fallbackUrl,'_blank','noopener');
   }else{
    msg.innerHTML='Almost done, one last tap. Reference <b>'+j.reference+'</b>. We opened an email to BuddyRide with your settlement request filled in. Press <b>Send</b> and the team will confirm one date with you, your driver, welfare buddy and settlement guide. <a href="'+j.mailto+'"><b>Open the email again</b></a>';
    window.location.href=j.mailto;
   }
  }catch(err){msg.textContent=err.message}
  if(btn){btn.disabled=false}
  msg.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
});
