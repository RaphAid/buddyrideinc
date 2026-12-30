/* Sidebar C: floating rounded app panel. Runs after sidebar-fix.js, which owns open and close toggling. */
(function(){
 var I={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10v9h11v-9"/><path d="M10 19v-5h4v5"/>',
 users:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><path d="M16 5.8a3.2 3.2 0 0 1 0 5.6M17.8 15.3c1.5.7 2.4 2 2.8 4.2"/>',
 book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7Z"/><path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v3H6.5A1.5 1.5 0 0 1 5 19.5Z"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.8h.01"/>',
 image:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m5 17 4.5-4.5 3 3L16 12l3 3"/>',
 help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.4A2.4 2.4 0 1 1 12 12.2V14"/><path d="M12 17h.01"/>',
 file:'<path d="M7 3.5h7L18.5 8v12.5h-11.5Z"/><path d="M13.5 3.5v5h5"/><path d="m9.3 15 2 2 3.6-3.8"/>',
 lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/>',
 chev:'<path d="m9.5 5.5 6 6.5-6 6.5"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'};
 function svg(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}
 var links=[['index.html','Home','home'],['meet-team.html','Meet the Team','users'],['learn.html','Learn with BuddyRide','book'],['about.html','About','info'],['gallery.html','Gallery','image'],['help.html','Help and FAQ','help'],['terms.html','Terms and consent','file'],['admin.html','Team sign in','lock']];
 var social=[['Instagram','https://www.instagram.com/buddyrideinc/','icon-instagram.png'],['TikTok','https://www.tiktok.com/@buddyrideinc','icon-tiktok.png'],['Facebook','https://www.facebook.com/buddyrideinc','icon-facebook.png'],['LinkedIn','https://www.linkedin.com/company/buddyrideinc','icon-linkedin.png'],['YouTube','https://www.youtube.com/@BuddyRideInc','icon-youtube.png']];
 var page=(location.pathname.split('/').pop()||'index.html');
 var pane=document.getElementById('sidePane');if(!pane)return;
 pane.classList.add('sidebar-c');
 var nav=links.map(function(l){return '<a class="link'+(l[0]==='admin.html'?' admin':'')+'" href="'+l[0]+'" data-name="'+l[1].toLowerCase()+'"'+(l[0]===page?' aria-current="page"':'')+'><span class="ico">'+svg(l[2])+'</span><span class="lab">'+l[1]+'</span><span class="chev">'+svg('chev')+'</span></a>';}).join('');
 var soc=social.map(function(s){return '<a href="'+s[1]+'" aria-label="'+s[0]+'" title="'+s[0]+'"><img src="'+s[2]+'" alt="'+s[0]+'"></a>';}).join('');
 pane.innerHTML='<div class="side-head"><div class="side-brand"><img src="buddyride-logo-white-transparent.png" alt="BuddyRide"><div class="side-tag">Free airport rides and settlement guidance</div></div>'
  +'<button class="side-close" id="sideCloseC" aria-label="Close menu">'+svg('close')+'</button></div>'
  +'<label class="side-search">'+svg('search')+'<input type="search" placeholder="Search pages" aria-label="Search pages" id="sideSearchC"></label>'
  +'<nav class="side-simple" aria-label="Site pages"><div class="side-note">Explore BuddyRide</div>'+nav
  +'<div class="side-empty" id="sideEmptyC">No page matches. Try another word.</div>'
  +'<div class="side-foot"><div class="side-cta"><a class="book" href="index.html#rideForm">Book your ride</a><a class="vol" href="index.html#volunteer">Volunteer</a></div>'
  +'<div class="side-card"><b>Questions? We are here.</b><span>Free airport rides and settlement guidance for international students.</span>'
  +'<a class="side-mail" href="mailto:buddyrideinc@gmail.com">'+svg('mail')+'buddyrideinc@gmail.com</a>'
  +'<div class="side-social">'+soc+'</div></div></div></nav>';
 function set(open){
  pane.classList.toggle('open',open);
  var scrim=document.getElementById('sideScrim');if(scrim)scrim.classList.toggle('open',open);
  pane.setAttribute('aria-hidden',open?'false':'true');
  var burger=document.getElementById('burgerBtn');if(burger)burger.setAttribute('aria-expanded',open?'true':'false');
  document.body.classList.toggle('br-side-open',open);
 }
 var close=document.getElementById('sideCloseC');
 close.addEventListener('click',function(e){e.preventDefault();set(false);var b=document.getElementById('burgerBtn');if(b)b.focus({preventScroll:true});});
 var input=document.getElementById('sideSearchC'),items=[].slice.call(pane.querySelectorAll('a.link')),empty=document.getElementById('sideEmptyC');
 input.addEventListener('input',function(){
  var q=input.value.trim().toLowerCase(),n=0;
  items.forEach(function(a){var show=!q||a.dataset.name.indexOf(q)>-1;a.style.display=show?'':'none';if(show)n++;});
  empty.style.display=n?'none':'block';
 });
 pane.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
 /* Ensure the Menu button always shows a hamburger plus label. */
 var burger=document.getElementById('burgerBtn');
 if(burger&&!burger.querySelector('.menu-ico')){
  burger.innerHTML='<span class="menu-ico" aria-hidden="true"><i></i><i></i></span><span class="menu-label">Menu</span>';
 }
})();
