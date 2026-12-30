/* Dark grouped sidebar, reference style chosen by Raphael Dec 30 2026. */
(function(){
 var I={search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'};
 function svg(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}
 var groups=[['New here?',[['index.html','Home']]],['About',[['about.html','About BuddyRide'],['meet-team.html','Meet the Team']]],['Learn',[['learn.html','Learn with BuddyRide'],['gallery.html','Gallery']]],['Help',[['help.html','Help and FAQ'],['terms.html','Terms and consent']]],['Book and volunteer',[['index.html#rideForm','Book your ride'],['index.html#volunteer','Volunteer with us']]]];
 var social=[['Instagram','https://www.instagram.com/buddyrideinc/','icon-instagram.png'],['TikTok','https://www.tiktok.com/@buddyrideinc','icon-tiktok.png'],['Facebook','https://www.facebook.com/buddyrideinc','icon-facebook.png'],['LinkedIn','https://www.linkedin.com/company/buddyrideinc','icon-linkedin.png'],['YouTube','https://www.youtube.com/@BuddyRideInc','icon-youtube.png']];
 var page=(location.pathname.split('/').pop()||'index.html');
 var pane=document.getElementById('sidePane');if(!pane)return;
 pane.classList.add('sidebar-dark');
 var nav=groups.map(function(g){return '<div class="side-group"><div class="side-label">'+g[0]+'</div>'+g[1].map(function(l){return '<a class="link" href="'+l[0]+'" data-name="'+l[1].toLowerCase()+'"'+(l[0]===page?' aria-current="page"':'')+'>'+l[1]+'</a>';}).join('')+'</div>';}).join('');
 var soc=social.map(function(s){return '<a href="'+s[1]+'" aria-label="'+s[0]+'" title="'+s[0]+'"><img src="'+s[2]+'" alt="'+s[0]+'"></a>';}).join('');
 pane.innerHTML='<div class="side-head"><div class="side-brand"><img src="buddyride-logo-white-transparent.png" alt="BuddyRide"><div class="side-tag">Free airport rides and settlement guidance</div></div>'
  +'<button class="side-close" id="sideCloseC" aria-label="Close menu">'+svg('close')+'</button></div>'
  +'<label class="side-search">'+svg('search')+'<input type="search" placeholder="Search pages" aria-label="Search pages" id="sideSearchC"></label>'
  +'<nav class="side-simple" aria-label="Site pages">'+nav
  +'<div class="side-empty" id="sideEmptyC">No page matches. Try another word.</div>'
  +'<div class="side-foot"><div class="side-label">Questions</div>'
  +'<a class="side-mail" href="mailto:buddyrideinc@gmail.com">'+svg('mail')+'buddyrideinc@gmail.com</a>'
  +'<div class="side-social">'+soc+'</div>'
  +'<div class="side-login"><a href="admin.html">Team sign in</a></div></div></nav>';
 function set(open){pane.classList.toggle('open',open);var scrim=document.getElementById('sideScrim');if(scrim)scrim.classList.toggle('open',open);pane.setAttribute('aria-hidden',open?'false':'true');var burger=document.getElementById('burgerBtn');if(burger)burger.setAttribute('aria-expanded',open?'true':'false');document.body.classList.toggle('br-side-open',open);}
 document.getElementById('sideCloseC').addEventListener('click',function(e){e.preventDefault();set(false);var b=document.getElementById('burgerBtn');if(b)b.focus({preventScroll:true});});
 var input=document.getElementById('sideSearchC'),items=[].slice.call(pane.querySelectorAll('a.link')),empty=document.getElementById('sideEmptyC');
 input.addEventListener('input',function(){var q=input.value.trim().toLowerCase(),n=0;items.forEach(function(a){var show=!q||a.dataset.name.indexOf(q)>-1;a.style.display=show?'':'none';if(show)n++;});pane.querySelectorAll('.side-group').forEach(function(g){var any=[].slice.call(g.querySelectorAll('a.link')).some(function(a){return a.style.display!=='none';});g.style.display=any?'':'none';});empty.style.display=n?'none':'block';});
 pane.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
 var burger=document.getElementById('burgerBtn');
 if(burger&&!burger.querySelector('.menu-ico')){burger.innerHTML='<span class="menu-ico" aria-hidden="true"><i></i><i></i></span><span class="menu-label">Menu</span>';}
})();
