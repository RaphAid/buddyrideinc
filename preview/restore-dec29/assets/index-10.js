(function(){var form=document.getElementById('partnerForm');if(!form)return;
form.addEventListener('submit',async function(e){e.preventDefault();
 var msg=form.querySelector('.form-msg');var terms=form.querySelector('input[name=consent]');
 if(!terms.checked){msg.classList.add('show');msg.textContent='Please agree to the BuddyRide terms and conditions. Your request cannot be made without agreement. Media consent is optional.';terms.focus();return}
 if(!form.querySelectorAll('input[name=capacities]:checked').length){msg.classList.add('show');msg.textContent='Please pick at least one partnership capacity.';return}
 if(!form.checkValidity()){form.reportValidity();return}
 var fd=new FormData(form);var data={};fd.forEach(function(v,k){if(data[k]!==undefined){data[k]=[].concat(data[k],v)}else{data[k]=v}});
 data.capacities=[].concat(data.capacities||[]);data.consent=true;
 var media=form.querySelector('input[name=mediaConsent]');data.mediaConsent=!!(media&&media.checked);
 var btn=form.querySelector('button[type=submit]');btn.disabled=true;msg.classList.add('show');msg.textContent='Sending...';
 try{
  var r=await fetch('/api/partnership',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
  var j=await r.json().catch(function(){return{}});
  if(!r.ok||!j.ok)throw new Error(j.error||'We could not send this. Please email buddyrideinc@gmail.com.');
  if(j.preview){msg.innerHTML='Preview success. This preview has no live backend, so nothing was sent or saved. On buddyride.org this same form sends directly. Reference <b>PREVIEW-ONLY</b>.';}else if(j.mode==='direct'){msg.innerHTML=(j.duplicate?'We already have this partnership request, so we did not add a duplicate. ':'Received. ')+'Reference <b>'+j.reference+'</b>. Our partnerships team will reply to <b>'+j.effectiveEmail+'</b>, please check inbox and spam.';}
  else{msg.innerHTML='Almost done, one last tap. Reference <b>'+j.reference+'</b>. We opened an email to BuddyRide with your partnership request filled in. Press <b>Send</b> and our partnerships team will reply. <a href="'+j.mailto+'"><b>Open the email again</b></a>';window.location.href=j.mailto;}
 }catch(err){msg.textContent=err.message}
 btn.disabled=false;msg.scrollIntoView({behavior:'smooth',block:'nearest'});
});})();
