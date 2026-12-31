/* BuddyRide gallery: filters, gentle tilt, lightbox zoom, swipe and keys. */
(function () {
  var grid = document.querySelector('.grid3');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card.gal'));
  if (!cards.length) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  cards.forEach(function (card, i) {
    var img = card.querySelector('img');
    var cap = card.querySelector('h3');
    if (!card.dataset.category) {
      card.dataset.category = i < 6 ? 'winter' : (i < 12 ? 'rides' : (i < 16 ? 'volunteers' : 'anniversary'));
    }
    if (img && !img.parentElement.classList.contains('gal-frame')) {
      var frame = document.createElement('div');
      frame.className = 'gal-frame';
      img.parentNode.insertBefore(frame, img);
      frame.appendChild(img);
    }
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Open photo: ' + (cap ? cap.textContent : 'BuddyRide gallery photo'));
  });

  var filters = document.createElement('div');
  filters.className = 'gal-filters';
  filters.setAttribute('role', 'group');
  filters.setAttribute('aria-label', 'Filter gallery photos');
  var count = document.createElement('p');
  count.className = 'gal-count';
  count.setAttribute('aria-live', 'polite');
  var cats = [
    ['all', 'All photos'], ['winter', 'Winter 2027'],
    ['rides', 'Rides'], ['volunteers', 'Volunteers']
  ];
  var visible = cards.slice();

  function applyFilter(key) {
    visible = cards.filter(function (c) { return key === 'all' || c.dataset.category === key; });
    cards.forEach(function (c) {
      var show = visible.indexOf(c) !== -1;
      c.classList.toggle('gal-hide', !show);
      c.classList.remove('gal-in');
      if (show && !reduced) { void c.offsetWidth; c.classList.add('gal-in'); }
    });
    count.textContent = visible.length + (visible.length === 1 ? ' photo' : ' photos');
    filters.querySelectorAll('.gal-chip').forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.dataset.filter === key ? 'true' : 'false');
    });
  }
  cats.forEach(function (pair) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'gal-chip';
    chip.dataset.filter = pair[0];
    chip.textContent = pair[1];
    chip.setAttribute('aria-pressed', pair[0] === 'all' ? 'true' : 'false');
    chip.addEventListener('click', function () { applyFilter(pair[0]); });
    filters.appendChild(chip);
  });
  grid.parentNode.insertBefore(filters, grid);
  grid.parentNode.insertBefore(count, grid);

  filters.style.display='none'; count.style.display='none';
  var folderDefs=[['winter','Winter 2027','Airport pickups this winter'],['rides','Rides','From arrivals to home'],['volunteers','Volunteers','The buddies who show up'],['anniversary','Anniversary','One year of BuddyRide']];
  var folders=document.createElement('div');folders.className='gal-folders';folders.setAttribute('aria-label','Rotating 3D gallery folders');folders.innerHTML='<div class="gal-folder-head"><h2>Choose a folder</h2><p>Drag to rotate. Tap the front folder to see its pictures.</p></div><div class="gal-folder-stage" aria-label="3D rotating folders: Winter 2027, Rides, Volunteers, Anniversary"><div class="gal-folder-ring"></div></div><div class="gal-folder-controls"><button type="button" data-dir="-1" aria-label="Previous folder">&#8592;</button><span>Winter 2027 · Rides · Volunteers · Anniversary</span><button type="button" data-dir="1" aria-label="Next folder">&#8594;</button></div>';
  var galShow=document.createElement('section');galShow.className='gal-show';galShow.setAttribute('aria-label','Automatic gallery slideshow');
  galShow.innerHTML='<div class="shade"></div><div class="caption"><h3></h3><p></p></div><div class="gal-controls"><button type="button" class="gal-play">Pause</button><button type="button" class="gal-prev2" aria-label="Previous slide">←</button><div class="gal-progress"><i></i></div><button type="button" class="gal-next2" aria-label="Next slide">→</button></div>';
  var title=document.createElement('div');title.className='gal-folder-title';title.innerHTML='<h2></h2><p class="gal-count"></p>';
  grid.parentNode.insertBefore(folders,grid);grid.parentNode.insertBefore(galShow,grid);grid.parentNode.insertBefore(title,grid);
  var slideIndex=0,timer=null,playing=!reduced,currentFolder='winter';
  function folderCards(key){return cards.filter(function(c){return c.dataset.category===key;});}
  function renderSlides(){
    var existing=galShow.querySelectorAll('.slide');
    if(existing.length!==visible.length||galShow.dataset.folder!==currentFolder){existing.forEach(function(x){x.remove();});galShow.dataset.folder=currentFolder;
    visible.forEach(function(card,i){var d=document.createElement('div');d.className='slide';var im=document.createElement('img');var src=card.querySelector('img');im.src=src.currentSrc||src.src;im.alt=src.alt||'';d.appendChild(im);galShow.insertBefore(d,galShow.firstChild);});}
    galShow.querySelectorAll('.slide').forEach(function(d,i){d.classList.toggle('active',i===slideIndex);});
    var card=visible[slideIndex];if(card){galShow.querySelector('.caption h3').textContent=card.querySelector('h3').textContent;galShow.querySelector('.caption p').textContent=folderDefs.filter(function(f){return f[0]===currentFolder;})[0][1]+' · '+(slideIndex+1)+' of '+visible.length;}
    var bar=galShow.querySelector('.gal-progress i');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';
    galShow.classList.toggle('playing',playing&&!reduced);
    galShow.querySelector('.gal-play').textContent=playing?'Pause':'Play';
  }
  function restart(){clearInterval(timer);if(playing&&!reduced&&visible.length>1){timer=setInterval(function(){slideIndex=(slideIndex+1)%visible.length;renderSlides();},5000);}}
  function openFolder(key){currentFolder=key;galShow.classList.remove('folder-in');void galShow.offsetWidth;galShow.classList.add('folder-in');slideIndex=0;applyFilter(key);title.querySelector('h2').textContent=folderDefs.filter(function(f){return f[0]===key;})[0][1];title.querySelector('.gal-count').textContent=visible.length+' photos';folders.querySelectorAll('.gal-folder').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.folder===key?'true':'false');});renderSlides();restart();}
  folderDefs.forEach(function(def){var list=folderCards(def[0]);var b=document.createElement('button');b.type='button';b.className='gal-folder';b.dataset.folder=def[0];b.setAttribute('aria-pressed','false');var cover=list[0].querySelector('img');var stack=list.map(function(c,j){var im=c.querySelector('img');return '<img class="cover-img'+(j===0?' is-active':'')+'" src="'+(im.currentSrc||im.src)+'" alt="" loading="lazy">';}).join('');var vid=(def[0]==='winter'&&!reduced)?'<video class="cover-video" muted loop playsinline preload="none" poster="'+(cover.currentSrc||cover.src)+'" aria-hidden="true"><source src="airport-bg.mp4" type="video/mp4"></video>':'';b.innerHTML='<div class="cover">'+stack+vid+'<span class="folder-icon">Folder</span>'+(vid?'<span class="cover-video-tag">Video</span>':'')+'</div><div class="meta"><h3>'+def[1]+'</h3><p>'+list.length+' photos · '+def[2]+'</p></div>';b.addEventListener('click',function(){openFolder(def[0]);galShow.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});});b.dataset.index=folderDefs.indexOf(def);folders.querySelector('.gal-folder-ring').appendChild(b);});
  galShow.addEventListener('pointerenter',function(){clearInterval(timer);galShow.classList.add('hover-paused');});galShow.addEventListener('pointerleave',function(){galShow.classList.remove('hover-paused');restart();});
  galShow.querySelector('.gal-play').addEventListener('click',function(){playing=!playing;renderSlides();restart();});
  galShow.querySelector('.gal-prev2').addEventListener('click',function(){slideIndex=(slideIndex-1+visible.length)%visible.length;renderSlides();restart();});
  galShow.querySelector('.gal-next2').addEventListener('click',function(){slideIndex=(slideIndex+1)%visible.length;renderSlides();restart();});
  var sx=null;galShow.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  galShow.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45){slideIndex=(slideIndex+(dx<0?1:-1)+visible.length)%visible.length;renderSlides();restart();}sx=null;},{passive:true});
  document.addEventListener('keydown',function(e){if(box.classList.contains('open'))return;if(e.key==='ArrowLeft'){slideIndex=(slideIndex-1+visible.length)%visible.length;renderSlides();restart();}else if(e.key==='ArrowRight'){slideIndex=(slideIndex+1)%visible.length;renderSlides();restart();}else if(e.key===' '&&document.activeElement===galShow){e.preventDefault();playing=!playing;renderSlides();restart();}});
  openFolder('winter');

  /* Rotating 3D folder ring. Drag, arrows, tap side folder to bring front, tap front to open. */
  var fStage=folders.querySelector('.gal-folder-stage'),fRing=folders.querySelector('.gal-folder-ring'),
      fBtns=Array.prototype.slice.call(folders.querySelectorAll('.gal-folder')),
      fAngle=0,fVel=0,fDrag=null,fLastX=0,fLastT=0,fMoved=0,fSuppress=0,fPaused=false,fResume=0,fAnim=0,fTiltY=0;
  function fRadius(){return window.innerWidth<640?205:300;}
  function fFront(){return ((Math.round(-fAngle/90)%4)+4)%4;}
  function fDraw(){fRing.style.transform=reduced?'none':'rotateX('+fTiltY.toFixed(2)+'deg) rotateY('+fAngle+'deg)';
    fBtns.forEach(function(b,i){b.classList.toggle('is-front',i===fFront());var v=b.querySelector('.cover-video');if(v){if(i===fFront()&&!reduced&&!document.hidden){if(v.paused)v.play().catch(function(){});}else if(!v.paused)v.pause();}});}
  function fLayout(){fBtns.forEach(function(b,i){b.style.transform=reduced?'none':'rotateY('+(i*90)+'deg) translateZ('+fRadius()+'px)';});fDraw();}
  function fAnimate(target){if(reduced)return;cancelAnimationFrame(fAnim);var start=fAngle,t0=performance.now();
    (function ease(t){var p=Math.min(1,(t-t0)/500);fAngle=start+(target-start)*(1-Math.pow(1-p,3));fDraw();if(p<1)fAnim=requestAnimationFrame(ease);})(t0);}
  function fGo(i){var target=-i*90;while(target-fAngle>180)target-=360;while(target-fAngle<-180)target+=360;fAnimate(target);fResume=Date.now()+10000;}
  function fSettle(){cancelAnimationFrame(fAnim);(function step(){fAngle+=fVel;fVel*=.94;fDraw();
    if(Math.abs(fVel)>.08){fAnim=requestAnimationFrame(step);return;}fAnimate(Math.round(fAngle/90)*90);})();}
  fStage.addEventListener('pointerdown',function(e){if(reduced)return;fDrag=e.pointerId;fLastX=e.clientX;fLastT=performance.now();fMoved=0;fVel=0;fPaused=true;cancelAnimationFrame(fAnim);fStage.setPointerCapture&&fStage.setPointerCapture(e.pointerId);});
  fStage.addEventListener('pointermove',function(e){if(fDrag!==e.pointerId||reduced)return;var now=performance.now(),dx=e.clientX-fLastX;fMoved+=Math.abs(dx);fAngle+=dx*.35;fVel=Math.max(-10,Math.min(10,dx*.35/Math.max(1,(now-fLastT)/16)));fLastX=e.clientX;fLastT=now;fDraw();});
  function fEnd(e){if(fDrag!==e.pointerId)return;fDrag=null;if(fMoved>8)fSuppress=Date.now();fPaused=false;fResume=Date.now()+8000;fSettle();}
  fStage.addEventListener('pointerup',fEnd);fStage.addEventListener('pointercancel',fEnd);
  folders.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.gal-folder'):null;if(!b)return;
    if(fSuppress&&Date.now()-fSuppress<450){fSuppress=0;e.preventDefault();e.stopPropagation();return;}
    if(!reduced&&Number(b.dataset.index)!==fFront()){e.preventDefault();e.stopPropagation();fGo(Number(b.dataset.index));}
    else fResume=Date.now()+12000;},true);
  folders.querySelectorAll('.gal-folder-controls button').forEach(function(b){b.addEventListener('click',function(){fGo(((fFront()+Number(b.dataset.dir))%4+4)%4);});});
  folders.addEventListener('pointerenter',function(){fPaused=true;fStage.classList.add('is-hover');});
  folders.addEventListener('pointerleave',function(){fPaused=false;fResume=Date.now()+2500;fStage.classList.remove('is-hover');fTiltY=0;fDraw();});
  fStage.addEventListener('pointermove',function(e){if(reduced||fDrag!==null||e.pointerType!=='mouse')return;var r=fStage.getBoundingClientRect();fTiltY=-((e.clientY-r.top)/r.height-.5)*5;fDraw();});
  var fLast=performance.now();
  (function fSpin(now){requestAnimationFrame(fSpin);if(reduced||fDrag!==null||fPaused||document.hidden||Date.now()<fResume){fLast=now;return;}
    fAngle-=(now-fLast)*.005;fLast=now;fDraw();})(fLast);
  window.addEventListener('resize',fLayout);fLayout();
  if(!reduced)fBtns.forEach(function(b,i){var imgs=b.querySelectorAll('.cover-img'),cur=0;if(imgs.length<2)return;setInterval(function(){if(document.hidden)return;imgs[cur].classList.remove('is-active');cur=(cur+1)%imgs.length;imgs[cur].classList.add('is-active');},3600+i*800);});


  if (fine && !reduced) {
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'translateY(-6px) perspective(800px) rotateX(' +
          (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  var box = document.createElement('div');
  box.className = 'gal-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Gallery photo viewer');
  box.innerHTML =
    '<button type="button" class="gal-btn gal-close" aria-label="Close photo viewer">Close</button>' +
    '<div class="gal-stage"><img alt=""></div>' +
    '<p class="gal-caption"></p><p class="gal-counter"></p>' +
    '<div class="gal-tools">' +
    '<button type="button" class="gal-btn gal-prev" aria-label="Previous photo">&#8592;</button>' +
    '<button type="button" class="gal-btn gal-zoomout" aria-label="Zoom out">-</button>' +
    '<button type="button" class="gal-btn gal-zoomin" aria-label="Zoom in">+</button>' +
    '<button type="button" class="gal-btn gal-next" aria-label="Next photo">&#8594;</button></div>';
  document.body.appendChild(box);
  var stage = box.querySelector('.gal-stage');
  var big = box.querySelector('img');
  var caption = box.querySelector('.gal-caption');
  var counter = box.querySelector('.gal-counter');
  var index = 0, zoom = 1, lastFocus = null;

  function setZoom(z) {
    zoom = Math.min(3, Math.max(1, z));
    big.style.transform = 'scale(' + zoom + ')';
    big.classList.toggle('zoomed', zoom > 1);
  }
  function show(i) {
    index = (i + visible.length) % visible.length;
    var card = visible[index];
    var img = card.querySelector('img');
    var cap = card.querySelector('h3');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    caption.textContent = cap ? cap.textContent : '';
    counter.textContent = (index + 1) + ' of ' + visible.length;
    setZoom(1);
  }
  function open(card) {
    lastFocus = document.activeElement;
    show(Math.max(0, visible.indexOf(card)));
    box.classList.add('open');
    document.body.classList.add('gal-lock');
    box.querySelector('.gal-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.body.classList.remove('gal-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  cards.forEach(function (card) {
    card.addEventListener('click', function () { open(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
    });
  });
  box.querySelector('.gal-close').addEventListener('click', close);
  box.querySelector('.gal-prev').addEventListener('click', function () { show(index - 1); });
  box.querySelector('.gal-next').addEventListener('click', function () { show(index + 1); });
  box.querySelector('.gal-zoomin').addEventListener('click', function () { setZoom(zoom + 0.5); });
  box.querySelector('.gal-zoomout').addEventListener('click', function () { setZoom(zoom - 0.5); });
  big.addEventListener('click', function () { setZoom(zoom > 1 ? 1 : 2); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === '+' || e.key === '=') setZoom(zoom + 0.5);
    else if (e.key === '-') setZoom(zoom - 0.5);
  });
  var startX = null;
  stage.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (startX === null || zoom > 1) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
})();
