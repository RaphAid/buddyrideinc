(function(){
var form=document.getElementById('vacancyForm'),role=document.getElementById('role'),err=document.getElementById('formError'),ok=document.getElementById('formSuccess');
document.querySelectorAll('[data-apply-role]').forEach(function(btn){btn.addEventListener('click',function(){role.value=btn.getAttribute('data-apply-role');document.getElementById('apply').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){document.getElementById('fullName').focus()},450);});});
function val(id){return document.getElementById(id).value.trim()}
form.addEventListener('submit',function(e){e.preventDefault();err.style.display='none';ok.style.display='none';
var problems=[];
if(!role.value)problems.push('choose the vacancy');
if(val('fullName').length<3)problems.push('enter your full name');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')))problems.push('enter a reachable email');
if(val('whatsapp').replace(/\D/g,'').length<7)problems.push('enter your WhatsApp number with country code');
if(!val('school'))problems.push('enter your school or university');
if(!val('city'))problems.push('enter your city');
if(val('cv')&&!/^https?:\/\//i.test(val('cv')))problems.push('CV link must start with https://');
if(val('experience').length<30)problems.push('add a little more experience, at least 30 characters');
if(val('why').length<30)problems.push('tell us why you want this role, at least 30 characters');
if(!document.getElementById('consent').checked)problems.push('agree to the BuddyRide terms and conditions, your application cannot be made without agreement');
if(problems.length){err.textContent='Please '+problems.join(', ')+'.';err.style.display='block';err.scrollIntoView({behavior:'smooth',block:'center'});return;}
var mediaEl=document.querySelector('#vacancyForm input[name=mediaConsent]');
var payload={role:role.value,fullName:val('fullName'),email:val('email'),whatsapp:val('whatsapp'),school:val('school'),city:val('city'),cv:val('cv'),experience:val('experience'),why:val('why'),consent:true,mediaConsent:!!(mediaEl&&mediaEl.checked)};
ok.innerHTML='Sending your application...';ok.style.display='block';
fetch('/api/vacancy',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)})
.then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
.then(function(res){var j=res.j;
 if(!res.ok||!j.ok){err.textContent=j.error||'We could not send your application. Please email buddyrideinc@gmail.com.';err.style.display='block';ok.style.display='none';return}
 if(j.preview){ok.innerHTML='Preview success. This preview has no live backend, so nothing was sent or saved. On buddyride.org this same form sends directly. Reference <b>PREVIEW-ONLY</b>.';}else if(j.mode==='direct'){ok.innerHTML=(j.duplicate?'We already have this exact application, so we did not add a duplicate. ':'Application received for <strong>'+role.value+'</strong>. ')+'<br>Reference: '+j.reference+'<br>We will email '+j.effectiveEmail+', please check inbox and spam.';}
 else{ok.innerHTML='Almost done, one last tap. Application for <strong>'+role.value+'</strong>.<br>Reference: '+j.reference+'<br>We opened an email to BuddyRide with your application filled in. Press <b>Send</b> and it reaches the team for review. <a href="'+j.mailto+'"><b>Open the email again</b></a>';window.location.href=j.mailto;}
 ok.style.display='block';ok.scrollIntoView({behavior:'smooth',block:'center'});})
.catch(function(){err.textContent='We could not send your application. Please email buddyrideinc@gmail.com.';err.style.display='block';ok.style.display='none';});
});
})();
