/* Sidebar fix: exact slim page list, Team sign in always visible. */
(function(){
 var links=[['index.html','Home'],['meet-team.html','Meet the Team'],['learn.html','Learn with BuddyRide'],['about.html','About'],['gallery.html','Gallery'],['help.html','Help and FAQ'],['terms.html','Terms and consent'],['admin.html','Team sign in']];
 var page=(location.pathname.split('/').pop()||'index.html');
 var pane=document.getElementById('sidePane');
 if(!pane){
  var scrim=document.createElement('div');scrim.className='side-scrim';scrim.id='sideScrim';document.body.appendChild(scrim);
  pane=document.createElement('aside');pane.className='sidepane';pane.id='sidePane';pane.setAttribute('aria-label','Site menu');pane.setAttribute('aria-hidden','true');
  pane.innerHTML='<div class="side-head"><img src="buddyride-logo-transparent.png" alt="BuddyRide"><button class="side-close" id="sideClose" aria-label="Close menu">✕</button></div><nav class="side-simple"></nav>';
  document.body.appendChild(pane);
  var burger=document.querySelector('.burger,nav button,[aria-controls="sidePane"]');
  if(!burger){burger=document.createElement('button');burger.className='burger';burger.id='burgerBtn';burger.innerHTML='<span class="menu-label">Menu</span>';burger.style.cssText='position:fixed;top:14px;left:14px;z-index:1100;min-height:48px;padding:10px 16px;border-radius:999px;border:2px solid #0d2f45;background:#fff;color:#0d2f45;font-weight:800';document.body.appendChild(burger);}
  burger.id=burger.id||'burgerBtn';burger.setAttribute('aria-controls','sidePane');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');
 }
 var nav=pane.querySelector('.side-simple');if(!nav){nav=document.createElement('nav');nav.className='side-simple';pane.appendChild(nav);}
 nav.innerHTML='<div class="side-note">Explore BuddyRide</div>'+links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===page?' aria-current="page"':'')+(l[0]==='admin.html'?' class="admin"':'')+'>'+l[1]+'</a>';}).join('');
 var scrim=document.getElementById('sideScrim'),burger=document.getElementById('burgerBtn')||document.querySelector('[aria-controls="sidePane"]'),close=document.getElementById('sideClose');
 function set(open){pane.classList.toggle('open',open);if(scrim)scrim.classList.toggle('open',open);pane.setAttribute('aria-hidden',open?'false':'true');if(burger)burger.setAttribute('aria-expanded',open?'true':'false');document.body.classList.toggle('br-side-open',open);if(open){nav.scrollTop=0;if(close)close.focus({preventScroll:true});}else if(burger)burger.focus({preventScroll:true});}
 if(burger&&!burger.dataset.brSideFix){burger.dataset.brSideFix='1';burger.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();set(!pane.classList.contains('open'));},true);}
 if(close&&!close.dataset.brSideFix){close.dataset.brSideFix='1';close.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();set(false);},true);}
 if(scrim&&!scrim.dataset.brSideFix){scrim.dataset.brSideFix='1';scrim.addEventListener('click',function(){set(false);});}
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pane.classList.contains('open'))set(false);});
 nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
})();
