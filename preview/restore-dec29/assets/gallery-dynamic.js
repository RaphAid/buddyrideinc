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
      card.dataset.category = i < 6 ? 'winter' : (i < 12 ? 'rides' : 'volunteers');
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
  applyFilter('all');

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
