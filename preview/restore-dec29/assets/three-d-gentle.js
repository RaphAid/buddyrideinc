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

/* Flipping Winter city cards. Existing Explore panel still opens below. */
var backs={Montreal:'YUL airport. STM metro and bus, OPUS card.',Guelph:'Land at Toronto Pearson YYZ, ride to Guelph.',Toronto:'YYZ or YTZ. TTC and Presto card.',Winnipeg:'YWG airport. Winnipeg Transit, Peggo card.'};
document.querySelectorAll('.city-explore').forEach(function(btn){
 var name=btn.textContent.replace('Explore','').replace(/[⌄\s]+$/,'').trim();
 btn.classList.add('br3d-city');btn.setAttribute('aria-label','Flip '+name+' city card and explore');
 btn.innerHTML='<span class="br3d-city-inner"><span class="br3d-city-face br3d-city-front"><strong>'+name+'</strong><small>Tap to flip and explore</small></span><span class="br3d-city-face br3d-city-back"><strong>'+name+'</strong><small>'+(backs[name]||'Free pickup and settlement guidance.')+'</small></span></span>';
 btn.addEventListener('click',function(){btn.classList.toggle('is-flipped');});
});

/* Gallery drag ring using existing real gallery photos. */
var grid=document.querySelector('.grid3');
if(grid){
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
 function draw(){ring.style.transform=reduced?'none':'rotateY('+angle+'deg)';}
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
