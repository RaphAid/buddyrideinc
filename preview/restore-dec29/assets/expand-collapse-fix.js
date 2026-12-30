/* Preserve typed data and exact return place; regular SVG icons. */
(function(){
 var expand='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg>';
 var collapse='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5"/></svg>';
 function paint(){document.querySelectorAll('.br-expand-btn').forEach(function(b){var on=b.getAttribute('aria-expanded')==='true';var html=on?collapse:expand;if(b.innerHTML!==html)b.innerHTML=html;b.setAttribute('aria-label',on?'Collapse form':'Expand form');b.title=on?'Collapse form':'Expand form';});}
 new MutationObserver(paint).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-expanded'],childList:false});
 document.addEventListener('click',function(e){var b=e.target.closest('.br-expand-btn');if(!b)return;var form=b.closest('form');if(!form)return;
  if(b.getAttribute('aria-expanded')!=='true'){form.dataset.brReturnY=String(window.scrollY);form.dataset.brReturnId=b.id||'';}
  setTimeout(function(){paint();if(b.getAttribute('aria-expanded')!=='true'&&form.dataset.brReturnY){window.scrollTo({top:Number(form.dataset.brReturnY),behavior:'auto'});b.focus({preventScroll:true});}},60);
 },true);
 document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var open=document.querySelector('.br-form-expanded .br-expand-btn[aria-expanded="true"]');if(open){var form=open.closest('form');var y=form&&form.dataset.brReturnY;setTimeout(function(){paint();if(y)window.scrollTo({top:Number(y),behavior:'auto'});open.focus({preventScroll:true});},80);}},true);
 paint();
})();
