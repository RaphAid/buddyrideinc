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
  var folders=document.createElement('div');folders.className='gal-folders';folders.setAttribute('aria-label','Gallery folder cards');folders.innerHTML='<div class="gal-folder-head"><h2>Choose a folder</h2><p>Tap a folder card and its pictures turn in.</p></div><div class="gal-folder-stage" aria-label="Folder cards: Winter 2027, Rides, Volunteers, Anniversary"><div class="gal-folder-ring"></div></div><div class="gal-folder-controls" hidden><button type="button" data-dir="-1" aria-label="Previous folder">&#8592;</button><span>Winter 2027 · Rides · Volunteers · Anniversary</span><button type="button" data-dir="1" aria-label="Next folder">&#8594;</button></div>';
  var galShow=document.createElement('section');galShow.className='gal-show';galShow.setAttribute('aria-label','Automatic gallery slideshow');
  galShow.innerHTML='<div class="shade"></div><div class="caption"><h3></h3><p></p></div><div class="gal-controls"><button type="button" class="gal-play">Pause</button><button type="button" class="gal-prev2" aria-label="Previous slide">←</button><div class="gal-progress"><i></i></div><button type="button" class="gal-next2" aria-label="Next slide">→</button></div>';
  var title=document.createElement('div');title.className='gal-folder-title';title.innerHTML='<h2></h2><p class="gal-count"></p>';
  grid.parentNode.insertBefore(folders,grid);grid.parentNode.insertBefore(galShow,grid);grid.parentNode.insertBefore(title,grid);
  var slideIndex=0,timer=null,playing=!reduced,currentFolder='winter';
  function folderCards(key){return cards.filter(function(c){return c.dataset.category===key;});}
  var turnDir=1;function renderSlides(){galShow.dataset.turn=turnDir<0?'back':'fwd';
    var existing=galShow.querySelectorAll('.slide');
    if(existing.length!==visible.length||galShow.dataset.folder!==currentFolder){existing.forEach(function(x){x.remove();});galShow.dataset.folder=currentFolder;
    visible.forEach(function(card,i){var d=document.createElement('div');d.className='slide';var im=document.createElement('img');var src=card.querySelector('img');im.src=src.currentSrc||src.src;im.alt=src.alt||'';d.appendChild(im);galShow.insertBefore(d,galShow.firstChild);});}
    galShow.querySelectorAll('.slide').forEach(function(d,i){d.classList.toggle('active',i===slideIndex);});
    var card=visible[slideIndex];if(card){galShow.querySelector('.caption h3').textContent=card.querySelector('h3').textContent;galShow.querySelector('.caption p').textContent=folderDefs.filter(function(f){return f[0]===currentFolder;})[0][1]+' · '+(slideIndex+1)+' of '+visible.length;}
    var bar=galShow.querySelector('.gal-progress i');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';
    galShow.classList.toggle('playing',playing&&!reduced);
    galShow.querySelector('.gal-play').textContent=playing?'Pause':'Play';
  }
  function restart(){clearInterval(timer);if(playing&&!reduced&&visible.length>1){timer=setInterval(function(){turnDir=1;slideIndex=(slideIndex+1)%visible.length;renderSlides();},5000);}}
  function openFolder(key){turnDir=1;currentFolder=key;visible=[];galShow.classList.remove('folder-in');void galShow.offsetWidth;galShow.classList.add('folder-in');slideIndex=0;applyFilter(key);title.querySelector('h2').textContent=folderDefs.filter(function(f){return f[0]===key;})[0][1];title.querySelector('.gal-count').textContent=visible.length+' photos';folders.querySelectorAll('.gal-folder').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.folder===key?'true':'false');});renderSlides();restart();}
  folderDefs.forEach(function(def){var list=folderCards(def[0]);var b=document.createElement('button');b.type='button';b.className='gal-folder';b.dataset.folder=def[0];b.setAttribute('aria-pressed','false');var cover=list[0].querySelector('img');var stack=list.map(function(c,j){var im=c.querySelector('img');return '<img class="cover-img'+(j===0?' is-active':'')+'" src="'+(im.currentSrc||im.src)+'" alt="" loading="lazy">';}).join('');var vid=(def[0]==='winter'&&!reduced)?'<video class="cover-video" muted loop playsinline preload="none" poster="'+(cover.currentSrc||cover.src)+'" aria-hidden="true"><source src="airport-bg.mp4" type="video/mp4"></video>':'';b.innerHTML='<div class="cover">'+stack+vid+'<span class="folder-icon">Folder</span>'+(vid?'<span class="cover-video-tag">Video</span>':'')+'</div><div class="meta"><h3>'+def[1]+'</h3><p>'+list.length+' photos · '+def[2]+'</p></div>';b.addEventListener('click',function(){openFolder(def[0]);galShow.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});});b.dataset.index=folderDefs.indexOf(def);folders.querySelector('.gal-folder-ring').appendChild(b);});
  galShow.addEventListener('pointerenter',function(){clearInterval(timer);galShow.classList.add('hover-paused');});galShow.addEventListener('pointerleave',function(){galShow.classList.remove('hover-paused');restart();});
  galShow.querySelector('.gal-play').addEventListener('click',function(){playing=!playing;renderSlides();restart();});
  galShow.querySelector('.gal-prev2').addEventListener('click',function(){turnDir=-1;slideIndex=(slideIndex-1+visible.length)%visible.length;renderSlides();restart();});
  galShow.querySelector('.gal-next2').addEventListener('click',function(){turnDir=1;slideIndex=(slideIndex+1)%visible.length;renderSlides();restart();});
  var sx=null;galShow.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  galShow.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45){slideIndex=(slideIndex+(dx<0?1:-1)+visible.length)%visible.length;renderSlides();restart();}sx=null;},{passive:true});
  document.addEventListener('keydown',function(e){if(box.classList.contains('open'))return;if(e.key==='ArrowLeft'){slideIndex=(slideIndex-1+visible.length)%visible.length;renderSlides();restart();}else if(e.key==='ArrowRight'){slideIndex=(slideIndex+1)%visible.length;renderSlides();restart();}else if(e.key===' '&&document.activeElement===galShow){e.preventDefault();playing=!playing;renderSlides();restart();}});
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
