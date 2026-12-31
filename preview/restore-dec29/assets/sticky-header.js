/* BuddyRide sticky header helper, Dec 30 2026.
   Some pages have no built-in Menu button in the header, so the
   sidebar script binds a footer button instead. Add a real Menu
   button inside the fixed header on those pages, wired to the
   same sidebar, so the menu stays visible while scrolling. */
(function(){
  var header=document.querySelector('body>nav:not(.br-acc):not(.br-legal),body>header:not(.hero),nav.top,header.top');
  if(!header)return;
  var burger=document.getElementById('burgerBtn');
  if(burger&&header.contains(burger))return;
  if(burger&&burger.parentElement===document.body){
    var inner0=header.querySelector('.nav,.topin')||header;
    burger.removeAttribute('style');
    inner0.insertBefore(burger,inner0.firstChild);
    return;
  }
  var inner=header.querySelector('.nav,.topin')||header;
  var btn=document.createElement('button');
  btn.className='burger';btn.type='button';
  btn.setAttribute('aria-label','Open menu');
  btn.setAttribute('aria-expanded','false');
  btn.setAttribute('aria-controls','sidePane');
  btn.innerHTML='<span class="menu-ico" aria-hidden="true"><i></i><i></i></span><span class="menu-label">Menu</span>';
  inner.insertBefore(btn,inner.firstChild);
  btn.addEventListener('click',function(){
    var target=document.getElementById('burgerBtn');
    if(target)target.click();
  });
  var pane=document.getElementById('sidePane');
  if(pane&&window.MutationObserver){
    new MutationObserver(function(){
      btn.setAttribute('aria-expanded',pane.classList.contains('open')?'true':'false');
    }).observe(pane,{attributes:true,attributeFilter:['class']});
  }
})();
