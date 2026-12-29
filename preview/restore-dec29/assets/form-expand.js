/* BuddyRide form expand and collapse, Dec 29 2026.
   Adds an Expand form button to each form. Expanded form fills the
   screen and scrolls inside itself. Collapse, Escape, or the same
   button returns it to its place. No data is moved or lost: the same
   form element only gains a class. External file only, CSP safe. */
(function () {
  var FORM_IDS = ['rideForm', 'volunteerForm', 'settlementForm',
    'partnerForm', 'vacancyForm'];
  var open = null;

  function setExpanded(entry, on) {
    entry.wrap.classList.toggle('br-form-expanded', on);
    document.body.classList.toggle('br-form-open', on);
    entry.btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    entry.btn.innerHTML = on ? '&#10530;' : '&#10529;'; entry.btn.setAttribute('aria-label', on ? 'Collapse form' : 'Expand form'); entry.btn.title = on ? 'Collapse form' : 'Expand form';
    if (on) {
      open = entry;
      entry.wrap.scrollTop = 0;
      var first = entry.form.querySelector(
        'input:not([type=hidden]),select,textarea,button');
      if (first) first.focus({ preventScroll: true });
    } else {
      open = null;
      entry.btn.focus({ preventScroll: true });
      entry.btn.scrollIntoView({ block: 'center' });
    }
  }

  FORM_IDS.forEach(function (id) {
    var form = document.getElementById(id);
    if (!form || form.dataset.brExpand) return;
    form.dataset.brExpand = '1';
    /* Expand the collapsible section body when there is one, so the
       section heading and toggle stay in the page. Otherwise expand
       the form itself. */
    var wrap = form.closest('[id$="Body"]') || form;
    var bar = document.createElement('div');
    bar.className = 'br-expand-bar';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'br-expand-btn';
    btn.innerHTML = '&#10529;'; btn.setAttribute('aria-label','Expand form'); btn.title='Expand form';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    bar.appendChild(btn);
    /* Bar lives inside the form so the Collapse button travels with
       the expanded form. Type button, so it never submits. */
    form.insertBefore(bar, form.firstChild);
    var entry = { form: form, wrap: wrap, btn: btn };
    btn.addEventListener('click', function () {
      if (open && open !== entry) setExpanded(open, false);
      setExpanded(entry, open !== entry);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open) setExpanded(open, false);
  });
})();
