/* BuddyRide 3D A Gentle: hero 3deg, stats 4deg, gallery 6deg, drag ring, city flip. */
(function(){
'use strict';
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tilt(el,max,pauseOnFocus){
 if(!el||reduced)return;
 var raf=0;
 el.addEventListener('pointermove',function(e){
  if(pauseOnFocus&&el.contains(document.activeElement))return;
  var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){
   el.style.transform='perspective(1000px) rotateX('+(-y*max*2).toFixed(2)+'deg) rotateY('+(x*max*2).toFixed(2)+'deg) translateY(-2px)';
  });
 });
 el.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);el.style.transform='';});
 if(pauseOnFocus)el.addEventListener('focusin',function(){el.style.transform='';});
}
tilt(document.querySelector('.booking'),3,true);
document.querySelectorAll('.wrap.grid>.card').forEach(function(c){tilt(c,4,false);});
document.querySelectorAll('.grid3 .card.gal').forEach(function(c){tilt(c,6,false);});

/* Rotating 3D Winter city cards: drag ring, landmark photos cycle, tap front card flips and Explore panel opens below. */
var cityData={
 Montreal:{back:'YUL airport. STM metro and bus, OPUS card.',photos:[['assets/cities/montreal-1.jpg','Mount Royal lookout in winter'],['assets/cities/montreal-2.jpg','Notre-Dame Basilica, Old Montreal']]},
 Guelph:{back:'Land at Toronto Pearson YYZ, ride to Guelph.',photos:[['assets/cities/guelph-1.jpg','Basilica of Our Lady Immaculate'],['assets/cities/guelph-2.jpg','Speed and Eramosa rivers']]},
 Toronto:{back:'YYZ or YTZ. TTC and Presto card.',photos:[['assets/cities/toronto-1.jpg','CN Tower and downtown skyline'],['assets/cities/toronto-2.jpg','Nathan Phillips Square and City Hall']]},
 Winnipeg:{back:'YWG airport. Winnipeg Transit, Peggo card.',photos:[['assets/cities/winnipeg-1.jpg','Esplanade Riel at dusk'],['assets/cities/winnipeg-2.jpg','Canadian Museum for Human Rights']]}
};
var cityWrap=document.getElementById('winterCities');
if(cityWrap){
 var cityBtns=Array.prototype.slice.call(cityWrap.querySelectorAll('.city-explore'));
 var stage=document.createElement('div');stage.className='br3d-city-stage';stage.setAttribute('aria-label','3D rotating Winter city cards. Drag left or right, tap the front card to flip and explore.');
 var ring=document.createElement('div');ring.className='br3d-city-ring';stage.appendChild(ring);
 var controls=document.createElement('div');controls.className='br3d-city-controls';
 controls.innerHTML='<button type="button" class="br3d-city-nav" data-dir="-1" aria-label="Previous city">&#8592;</button><span class="br3d-city-hint">Hover to pause. Drag to rotate. Tap front card to flip and explore.</span><button type="button" class="br3d-city-nav" data-dir="1" aria-label="Next city">&#8594;</button><button type="button" class="br3d-city-video-toggle" aria-label="Pause city video">Pause video</button><span class="br3d-city-dots" aria-hidden="true"></span>';
 var credits=document.createElement('details');credits.className='br3d-city-credits';
 credits.innerHTML='<summary>City photo credits</summary><p>Montreal: Wilfredo Rodriguez, CC0; Noon Plastic, CC BY 4.0. Guelph: Maksim Sokolov and Ryan Hodnett, CC BY-SA 4.0. Toronto: TheWxResearcher, CC0; Taxiarchos228, CC BY 3.0. Winnipeg: Ethan Sahagun, CC BY 4.0; Milorad Dimic, CC BY-SA 4.0. Photos via Wikimedia Commons, resized.</p>';
 cityBtns.forEach(function(btn,i){
  var name=btn.textContent.replace('Explore','').replace(/[\u2304\s]+$/,'').trim();
  var d=cityData[name]||{back:'Free pickup and settlement guidance.',photos:[]};
  btn.classList.add('br3d-city');btn.dataset.city=name;btn.dataset.index=i;
  btn.setAttribute('aria-label','Flip '+name+' city card and explore');
  var imgs=d.photos.map(function(p,j){return '<img class="br3d-city-photo'+(j===0?' is-active':'')+'" src="'+p[0]+'" alt="'+p[1]+', '+name+'" loading="lazy">';}).join('');
  var vid=reduced?'':'<video class="br3d-city-video" muted loop playsinline preload="none" poster="'+(d.photos[0]?d.photos[0][0]:'')+'" aria-hidden="true"><source src="assets/cities/'+name.toLowerCase()+'.mp4" type="video/mp4"></video>';
  btn.innerHTML='<span class="br3d-city-inner"><span class="br3d-city-face br3d-city-front">'+imgs+vid+'<span class="br3d-city-shade"></span><span class="br3d-city-copy"><strong>'+name+'</strong><small class="br3d-city-caption">'+(d.photos[0]?d.photos[0][1]:'')+'</small><small>Tap to flip and explore</small></span></span><span class="br3d-city-face br3d-city-back"><strong>'+name+'</strong><small>'+d.back+'</small><small>Explore details below</small></span></span>';
  btn.addEventListener('click',function(){btn.classList.toggle('is-flipped');});
  ring.appendChild(btn);
 });
 cityWrap.appendChild(stage);cityWrap.appendChild(controls);cityWrap.appendChild(credits);
 var angle=0,vel=0,drag=null,lastX=0,lastT=0,moved=0,suppress=false,paused=false,resumeAt=0,anim=0,videoPaused=false,tiltX=0,tiltY=0;
 var dots=controls.querySelector('.br3d-city-dots');cityBtns.forEach(function(){dots.appendChild(document.createElement('i'));});
 controls.querySelector('.br3d-city-video-toggle').addEventListener('click',function(){videoPaused=!videoPaused;this.textContent=videoPaused?'Play video':'Pause video';this.setAttribute('aria-label',videoPaused?'Play city video':'Pause city video');draw();});
 function radius(){return window.innerWidth<640?205:295;}
 function layout(){cityBtns.forEach(function(b,i){b.style.transform=reduced?'none':'rotateY('+(i*90)+'deg) translateZ('+radius()+'px)';});draw();}
 function frontIndex(){return ((Math.round(-angle/90)%4)+4)%4;}
 function draw(){ring.style.transform=reduced?'none':'rotateX('+tiltY.toFixed(2)+'deg) rotateY('+angle+'deg)';Array.prototype.forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===frontIndex());});
  var f=frontIndex();cityBtns.forEach(function(b,i){b.classList.toggle('is-front',i===f);var v=b.querySelector('.br3d-city-video');if(v){if(i===f&&!reduced&&!videoPaused&&!document.hidden){if(v.paused)v.play().catch(function(){});}else if(!v.paused)v.pause();}b.setAttribute('aria-hidden',(!reduced&&i!==f&&Math.abs(((angle+i*90+180)%360+360)%360-180)>100)?'true':'false');});}
 function goTo(i){var target=-i*90;while(target-angle>180)target-=360;while(target-angle<-180)target+=360;animateTo(target);}
 function animateTo(target){if(reduced)return;cancelAnimationFrame(anim);var start=angle,t0=performance.now();
  (function ease(t){var p=Math.min(1,(t-t0)/480);angle=start+(target-start)*(1-Math.pow(1-p,3));draw();if(p<1)anim=requestAnimationFrame(ease);})(t0);}
 function settle(){cancelAnimationFrame(anim);
  (function step(){angle+=vel;vel*=.94;draw();if(Math.abs(vel)>.08){anim=requestAnimationFrame(step);return;}animateTo(Math.round(angle/90)*90);})();}
 stage.addEventListener('pointerdown',function(e){if(reduced)return;drag=e.pointerId;lastX=e.clientX;lastT=performance.now();moved=0;vel=0;paused=true;cancelAnimationFrame(anim);stage.setPointerCapture&&stage.setPointerCapture(e.pointerId);});
 stage.addEventListener('pointermove',function(e){if(drag!==e.pointerId||reduced)return;var now=performance.now(),dx=e.clientX-lastX;moved+=Math.abs(dx);angle+=dx*.35;vel=Math.max(-10,Math.min(10,dx*.35/Math.max(1,(now-lastT)/16)));lastX=e.clientX;lastT=now;draw();});
 function endDrag(e){if(drag!==e.pointerId)return;drag=null;if(moved>8)suppress=Date.now();resumeAt=Date.now()+6000;paused=false;settle();}
 stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
 cityWrap.addEventListener('click',function(e){
  var btn=e.target.closest?e.target.closest('.city-explore'):null;if(!btn)return;
  if(suppress&&Date.now()-suppress<450){suppress=false;e.preventDefault();e.stopPropagation();return;}
  if(!reduced&&Number(btn.dataset.index)!==frontIndex()){e.preventDefault();e.stopPropagation();goTo(Number(btn.dataset.index));resumeAt=Date.now()+6000;}
 },true);
 controls.querySelectorAll('.br3d-city-nav').forEach(function(b){b.addEventListener('click',function(){angle+=Number(b.dataset.dir)*-90;animateTo(Math.round(angle/90)*90);resumeAt=Date.now()+6000;});});
 cityWrap.addEventListener('pointerenter',function(){paused=true;stage.classList.add('is-hover');});cityWrap.addEventListener('pointerleave',function(){paused=false;resumeAt=Date.now()+2500;stage.classList.remove('is-hover');tiltX=0;tiltY=0;draw();});
 stage.addEventListener('pointermove',function(e){if(reduced||drag!==null||e.pointerType!=='mouse')return;var r=stage.getBoundingClientRect();tiltX=((e.clientX-r.left)/r.width-.5)*7;tiltY=-((e.clientY-r.top)/r.height-.5)*5;draw();});
 stage.addEventListener('focusin',function(){paused=true;});stage.addEventListener('focusout',function(){paused=false;resumeAt=Date.now()+2500;});
 /* Slow auto rotation, pauses on drag, hover, flipped card, hidden tab. */
 var lastFrame=performance.now();
 (function spin(now){requestAnimationFrame(spin);if(reduced||drag!==null||paused||document.hidden||Date.now()<resumeAt||cityWrap.querySelector('.is-flipped')){lastFrame=now;return;}
  angle-=(now-lastFrame)*.006;lastFrame=now;draw();})(lastFrame);
 /* Landmark photos cycle with a 3D flip on each card. */
 if(!reduced)cityBtns.forEach(function(btn,i){
  var photos=btn.querySelectorAll('.br3d-city-photo'),cap=btn.querySelector('.br3d-city-caption'),d=cityData[btn.dataset.city],cur=0;
  if(photos.length<2)return;
  setInterval(function(){if(document.hidden||btn.classList.contains('is-flipped')||videoPaused)return;
   photos[cur].classList.remove('is-active');cur=(cur+1)%photos.length;photos[cur].classList.add('is-active');
   if(cap&&d){cap.classList.add('fade');setTimeout(function(){cap.textContent=d.photos[cur][1];cap.classList.remove('fade');},350);}},4200+i*700);
 });
 window.addEventListener('resize',layout);layout();
}

/* Gallery drag ring using existing real gallery photos. */
var grid=document.querySelector('.grid3');
if(grid&&!document.querySelector('.gal-folders')){
 var cards=Array.prototype.slice.call(grid.querySelectorAll('.card.gal')).slice(0,8);
 var wrap=document.createElement('section');wrap.className='br3d-ring-wrap';wrap.setAttribute('aria-label','Drag gallery photos in 3D');
 wrap.innerHTML='<h2>Drag the photos</h2><p>Move left or right. Real BuddyRide arrivals and volunteers.</p><div class="br3d-ring-stage" tabindex="0" aria-label="3D photo ring, drag or use arrow keys"><div class="br3d-ring"></div></div>';
 var ring=wrap.querySelector('.br3d-ring'),stage=wrap.querySelector('.br3d-ring-stage');
 var radius=window.innerWidth<640?250:310;
 cards.forEach(function(card,i){
  var img=card.querySelector('img'),cap=card.querySelector('h3'),fig=document.createElement('figure');
  fig.innerHTML='<img alt=""><figcaption></figcaption>';
  fig.querySelector('img').src=img.currentSrc||img.src;fig.querySelector('img').alt=img.alt||'';
  fig.querySelector('figcaption').textContent=cap?cap.textContent:'BuddyRide';
  fig.style.transform='rotateY('+(i*360/cards.length)+'deg) translateZ('+radius+'px)';
  ring.appendChild(fig);
 });
 var anchor=document.querySelector('.gal-folders')||grid;
 anchor.parentNode.insertBefore(wrap,anchor);
 var angle=0,vel=0,drag=null,lastX=0,lastT=0,anim=0;
 function draw(){ring.style.transform=reduced?'none':'rotateX('+tiltY.toFixed(2)+'deg) rotateY('+angle+'deg)';Array.prototype.forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===frontIndex());});}
 function settle(){
  if(reduced)return;cancelAnimationFrame(anim);
  function step(){angle+=vel;vel*=.94;draw();
   if(Math.abs(vel)>.08){anim=requestAnimationFrame(step);return;}
   var unit=360/cards.length,target=Math.round(angle/unit)*unit,start=angle,t0=performance.now();
   (function ease(t){var p=Math.min(1,(t-t0)/260);angle=start+(target-start)*(1-Math.pow(1-p,3));draw();if(p<1)anim=requestAnimationFrame(ease);})(t0);
  }anim=requestAnimationFrame(step);
 }
 stage.addEventListener('pointerdown',function(e){if(reduced)return;drag=e.pointerId;lastX=e.clientX;lastT=performance.now();vel=0;cancelAnimationFrame(anim);stage.setPointerCapture&&stage.setPointerCapture(e.pointerId);});
 stage.addEventListener('pointermove',function(e){if(drag!==e.pointerId||reduced)return;var now=performance.now(),dx=e.clientX-lastX;angle+=dx*.35;vel=Math.max(-10,Math.min(10,dx*.35/Math.max(1,(now-lastT)/16)));lastX=e.clientX;lastT=now;draw();});
 function end(e){if(drag!==e.pointerId)return;drag=null;settle();}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('keydown',function(e){if(reduced)return;if(e.key==='ArrowLeft'){angle+=360/cards.length;draw();}if(e.key==='ArrowRight'){angle-=360/cards.length;draw();}});
 draw();
}
})();
