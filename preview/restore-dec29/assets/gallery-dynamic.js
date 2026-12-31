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
      if (show && !reduced) { c.style.animationDelay=(visible.indexOf(c)*90)+'ms'; void c.offsetWidth; c.classList.add('gal-in'); }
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
  var folders=document.createElement('div');folders.className='gal-folders';folders.setAttribute('aria-label','Gallery folder cards');folders.innerHTML='<div class="gal-folder-head"><h2>Choose a folder</h2><p>Tap a folder card and its pictures spin in 3D. Drag to turn them, tap the front picture to open it.</p></div><div class="gal-folder-stage" aria-label="Folder cards: Winter 2027, Rides, Volunteers, Anniversary"><div class="gal-folder-ring"></div></div><div class="gal-folder-controls" hidden><button type="button" data-dir="-1" aria-label="Previous folder">&#8592;</button><span>Winter 2027 · Rides · Volunteers · Anniversary</span><button type="button" data-dir="1" aria-label="Next folder">&#8594;</button></div>';
  var galShow=document.createElement('section');galShow.className='gal-show gal-ring-show';galShow.setAttribute('aria-label','Folder pictures in a rotating 3D ring');
  galShow.innerHTML='<div class="gal-ring-stage" aria-label="Drag to rotate the pictures"><div class="gal-ring"></div></div><div class="caption"><h3></h3><p></p></div><div class="gal-controls"><button type="button" class="gal-play">Pause</button><button type="button" class="gal-prev2" aria-label="Previous picture">\u2190</button><span class="gal-ring-hint">Drag to turn</span><button type="button" class="gal-next2" aria-label="Next picture">\u2192</button></div>';
  var title=document.createElement('div');title.className='gal-folder-title';title.innerHTML='<h2></h2><p class="gal-count"></p>';
  grid.parentNode.insertBefore(folders,grid);grid.parentNode.insertBefore(galShow,grid);grid.parentNode.insertBefore(title,grid);
  var ringEl=galShow.querySelector('.gal-ring'),stageEl=galShow.querySelector('.gal-ring-stage');
  var playing=!reduced,currentFolder='winter',angle=0,targetAngle=null,velocity=0,dragging=false,hoverPaused=false,resumeAt=0,frontIndex=-1,ringItems=[];
  function folderCards(key){return cards.filter(function(c){return c.dataset.category===key;});}
  function stepDeg(){return visible.length?360/visible.length:360;}
  function ringRadius(){var w=ringItems.length?ringItems[0].offsetWidth:340;var n=Math.max(visible.length,3);return Math.max(w*0.72,(w/2)/Math.tan(Math.PI/n)+36);}
  function layoutRing(){var r=ringRadius();ringItems.forEach(function(item,i){item.style.transform='rotateY('+(i*stepDeg())+'deg) translateZ('+r+'px)';});}
  function nearestIndex(){if(!visible.length)return 0;var n=visible.length;return ((Math.round(-angle/stepDeg())%n)+n)%n;}
  function renderRing(){
    ringEl.style.transform='translateZ(-'+ringRadius()+'px) rotateY('+angle+'deg)';
    var idx=nearestIndex();
    if(idx!==frontIndex){frontIndex=idx;ringItems.forEach(function(item,i){item.classList.toggle('is-front',i===idx);});
      var card=visible[idx];
      if(card){galShow.querySelector('.caption h3').textContent=card.querySelector('h3').textContent;
        galShow.querySelector('.caption p').textContent=folderDefs.filter(function(f){return f[0]===currentFolder;})[0][1]+' \u00b7 '+(idx+1)+' of '+visible.length;}}
    galShow.querySelector('.gal-play').textContent=playing?'Pause':'Play';
  }
  function buildRing(){
    ringEl.innerHTML='';ringItems=[];frontIndex=-1;
    visible.forEach(function(card,i){
      var src=card.querySelector('img');var cap=card.querySelector('h3');
      var item=document.createElement('button');item.type='button';item.className='gal-ring-item';item.dataset.index=i;
      item.setAttribute('aria-label','Picture '+(i+1)+': '+(cap?cap.textContent:'BuddyRide photo')+'. Tap to bring to front, tap again to open.');
      var face='<span class="gal-ring-face"><img src="'+(src.currentSrc||src.src)+'" alt="" draggable="false"><span class="gal-ring-cap">'+(cap?cap.textContent:'')+'</span></span>';
      item.innerHTML=face+'<span class="gal-ring-face gal-ring-back" aria-hidden="true"><img src="'+(src.currentSrc||src.src)+'" alt="" draggable="false"></span>';
      item.addEventListener('click',function(){
        if(item.dataset.dragged==='1'){item.dataset.dragged='';return;}
        if(nearestIndex()===i){open(card);}else{goTo(i);}
      });
      ringEl.appendChild(item);ringItems.push(item);
    });
    layoutRing();renderRing();
  }
  function goTo(i){var n=visible.length;if(!n)return;var desired=-i*stepDeg();var turns=Math.round((angle-desired)/360);targetAngle=desired+turns*360;velocity=0;}
  function stepBy(dir){targetAngle=(targetAngle===null?Math.round(angle/stepDeg())*stepDeg():targetAngle)-dir*stepDeg();velocity=0;}
  function openFolder(key){currentFolder=key;angle=0;targetAngle=null;velocity=0;applyFilter(key);
    title.querySelector('h2').textContent=folderDefs.filter(function(f){return f[0]===key;})[0][1];
    title.querySelector('.gal-count').textContent=visible.length+' photos';
    folders.querySelectorAll('.gal-folder').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.folder===key?'true':'false');});
    buildRing();}
  folderDefs.forEach(function(def){var list=folderCards(def[0]);var b=document.createElement('button');b.type='button';b.className='gal-folder';b.dataset.folder=def[0];b.setAttribute('aria-pressed','false');var cover=list[0].querySelector('img');var stack=list.map(function(c,j){var im=c.querySelector('img');return '<img class="cover-img'+(j===0?' is-active':'')+'" src="'+(im.currentSrc||im.src)+'" alt="" loading="lazy">';}).join('');var vid=(def[0]==='winter'&&!reduced)?'<video class="cover-video" muted loop playsinline preload="none" poster="'+(cover.currentSrc||cover.src)+'" aria-hidden="true"><source src="airport-bg.mp4" type="video/mp4"></video>':'';b.innerHTML='<div class="cover">'+stack+vid+'<span class="folder-icon">Folder</span>'+(vid?'<span class="cover-video-tag">Video</span>':'')+'</div><div class="meta"><h3>'+def[1]+'</h3><p>'+list.length+' photos \u00b7 '+def[2]+'</p></div>';b.addEventListener('click',function(){openFolder(def[0]);galShow.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});});b.dataset.index=folderDefs.indexOf(def);folders.querySelector('.gal-folder-ring').appendChild(b);});
  /* Ring motion: slow auto rotate, hover or focus stops it, drag turns it. */
  var lastT=0;
  function tick(t){
    requestAnimationFrame(tick);
    if(reduced||document.hidden)return;
    var dt=Math.min(50,t-(lastT||t));lastT=t;
    if(dragging){renderRing();return;}
    if(targetAngle!==null){
      var diff=targetAngle-angle;angle+=diff*Math.min(1,dt/140);
      if(Math.abs(diff)<0.05){angle=targetAngle;targetAngle=null;}
    }else if(Math.abs(velocity)>0.01){
      angle+=velocity*dt/16.7;velocity*=0.94;
      if(Math.abs(velocity)<=0.05){velocity=0;targetAngle=Math.round(angle/stepDeg())*stepDeg();}
    }else if(playing&&!hoverPaused&&t>resumeAt){
      angle-=dt*0.006;
    }
    renderRing();
  }
  if(!reduced)requestAnimationFrame(tick);
  stageEl.addEventListener('pointerenter',function(){hoverPaused=true;galShow.classList.add('hover-paused');});
  stageEl.addEventListener('pointerleave',function(){hoverPaused=false;resumeAt=performance.now()+2500;galShow.classList.remove('hover-paused');});
  galShow.addEventListener('focusin',function(){hoverPaused=true;});
  galShow.addEventListener('focusout',function(){hoverPaused=false;resumeAt=performance.now()+2500;});
  var dragX=null,dragMoved=0;
  stageEl.addEventListener('pointerdown',function(e){dragging=true;dragX=e.clientX;dragMoved=0;velocity=0;targetAngle=null;stageEl.setPointerCapture&&e.pointerId!==undefined&&stageEl.setPointerCapture(e.pointerId);});
  stageEl.addEventListener('pointermove',function(e){if(!dragging||dragX===null)return;var dx=e.clientX-dragX;dragX=e.clientX;dragMoved+=Math.abs(dx);angle+=dx*0.32;velocity=dx*0.32;renderRing();});
  function endDrag(){if(!dragging)return;dragging=false;dragX=null;
    if(dragMoved>6){ringItems.forEach(function(item){item.dataset.dragged='1';});setTimeout(function(){ringItems.forEach(function(item){item.dataset.dragged='';});},80);}
    if(Math.abs(velocity)<=0.05)targetAngle=Math.round(angle/stepDeg())*stepDeg();
    resumeAt=performance.now()+2500;}
  stageEl.addEventListener('pointerup',endDrag);
  stageEl.addEventListener('pointercancel',endDrag);
  galShow.querySelector('.gal-play').addEventListener('click',function(){playing=!playing;renderRing();});
  galShow.querySelector('.gal-prev2').addEventListener('click',function(){stepBy(-1);});
  galShow.querySelector('.gal-next2').addEventListener('click',function(){stepBy(1);});
  window.addEventListener('resize',function(){layoutRing();renderRing();});
  document.addEventListener('keydown',function(e){if(typeof box!=='undefined'&&box.classList.contains('open'))return;if(e.key==='ArrowLeft')stepBy(-1);else if(e.key==='ArrowRight')stepBy(1);});
  openFolder('winter');

  /* Folder cards with motion. Covers cycle, hover pauses and tilts, click turns images in. */
  var fBtns=Array.prototype.slice.call(folders.querySelectorAll('.gal-folder'));
  fBtns.forEach(function(b,i){
    b.classList.add('is-card');
    if(i===0)b.classList.add('is-front');
    var v=b.querySelector('.cover-video');
    if(v&&!reduced&&!document.hidden){v.play().catch(function(){});}
    b.addEventListener('pointerenter',function(){b.classList.add('is-hover');if(v&&!v.paused)v.pause();});
    b.addEventListener('pointerleave',function(){b.classList.remove('is-hover');b.style.transform='';if(v&&!reduced&&!document.hidden)v.play().catch(function(){});});
    if(fine&&!reduced)b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='translateY(-8px) perspective(900px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*9).toFixed(2)+'deg)';});
    b.addEventListener('focus',function(){b.classList.add('is-hover');});
    b.addEventListener('blur',function(){b.classList.remove('is-hover');b.style.transform='';});
  });
  document.addEventListener('visibilitychange',function(){fBtns.forEach(function(b){var v=b.querySelector('.cover-video');if(!v)return;if(document.hidden)v.pause();else if(!reduced&&!b.classList.contains('is-hover'))v.play().catch(function(){});});});
  if(!reduced)fBtns.forEach(function(b,i){var imgs=b.querySelectorAll('.cover-img'),cur=0;if(imgs.length<2)return;setInterval(function(){if(document.hidden||b.classList.contains('is-hover'))return;imgs[cur].classList.remove('is-active');cur=(cur+1)%imgs.length;imgs[cur].classList.add('is-active');},3400+i*700);});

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
