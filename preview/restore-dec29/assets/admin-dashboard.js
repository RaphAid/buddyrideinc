/* Retractable general admin LOGIN, full live dashboard on buddyride.org.
   Raphael Dec 29 2026: individual login details per admin, removable.
   Login retracts after sign in. Dashboard updates every 30 seconds and
   admins operate rides, volunteers, settlement and outbox here. */
(function () {
  var login = document.getElementById('team-login');
  var toggle = document.getElementById('login-toggle');
  var note = document.getElementById('login-bar-note');
  var status = document.getElementById('dash-status');
  var lock = document.getElementById('dash-lock');
  var app = document.getElementById('dash-app');
  var list = document.getElementById('dash-list');
  var counts = document.getElementById('dash-counts');
  var updated = document.getElementById('dash-updated');
  var search = document.getElementById('dash-search');
  var refreshBtn = document.getElementById('dash-refresh');
  var signoutBtn = document.getElementById('dash-signout');
  var accountsPanel = document.getElementById('accounts-panel');
  var state = { me: null, data: null, tab: 'rides', timer: null, lastActivity: Date.now() };
  if (!status || !app) return;

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function setLoginOpen(open, text) {
    login.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    note.textContent = text || (open ? 'Approved admins only. Tap to retract the login.'
      : 'Login retracted. Tap to expand.');
  }
  toggle.addEventListener('click', function () { setLoginOpen(!login.classList.contains('is-open')); });
  ['click', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function () { state.lastActivity = Date.now(); }, { passive: true });
  });

  function api(path, options) {
    options = options || {}; options.credentials = 'same-origin';
    options.headers = { 'Accept': 'application/json', 'Content-Type': 'application/json' };
    return fetch(path, options).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { d._status = r.status; return d; });
    });
  }
  function locked(message) {
    clearInterval(state.timer); state.me = null; state.data = null;
    app.hidden = true; lock.hidden = false; refreshBtn.hidden = true; signoutBtn.hidden = true;
    status.innerHTML = '<b>Dashboard locked.</b> ' + esc(message);
    setLoginOpen(true);
  }

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('login-message'); msg.textContent = 'Signing in...';
    api('/api/admin-login', { method: 'POST', body: JSON.stringify({ action: 'login',
      email: document.getElementById('login-email').value,
      password: document.getElementById('login-password').value }) }).then(function (d) {
      if (!d.ok) { msg.textContent = d.message || 'Sign in failed. Check your login details.'; return; }
      msg.textContent = '';
      if (d.mustChange) {
        document.getElementById('login-form').hidden = true;
        document.getElementById('change-form').hidden = false;
        document.getElementById('change-current').value = document.getElementById('login-password').value;
        return;
      }
      openDashboard();
    }).catch(function () { msg.textContent = 'Sign in is unavailable right now.'; });
  });
  document.getElementById('change-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('change-message');
    api('/api/admin-login', { method: 'POST', body: JSON.stringify({ action: 'change_password',
      currentPassword: document.getElementById('change-current').value,
      newPassword: document.getElementById('change-new').value }) }).then(function (d) {
      if (!d.ok) { msg.textContent = d.message || 'Password change failed.'; return; }
      document.getElementById('change-form').hidden = true;
      document.getElementById('login-form').hidden = false;
      openDashboard();
    });
  });
  signoutBtn.addEventListener('click', function () {
    api('/api/admin-login', { method: 'POST', body: JSON.stringify({ action: 'logout' }) })
      .then(function () { locked('Signed out. Sign in with your approved login details.'); });
  });
  refreshBtn.addEventListener('click', loadData);

  function openDashboard() {
    setLoginOpen(false, 'Signed in. Login retracted. Tap to expand.');
    loadData();
    clearInterval(state.timer);
    state.timer = setInterval(function () {
      if (Date.now() - state.lastActivity > 30 * 60 * 1000) {
        api('/api/admin-login', { method: 'POST', body: JSON.stringify({ action: 'logout' }) });
        locked('Signed out after 30 minutes idle.');
        return;
      }
      loadData();
    }, 30000);
  }
  function loadData() {
    api('/api/admin-data').then(function (d) {
      if (!d.ok) {
        if (d.error === 'change_password_first') { setLoginOpen(true); return; }
        locked(d.message || 'Sign in with your approved login details. No dashboard data is loaded before sign in.');
        return;
      }
      state.me = d.me; state.data = d;
      lock.hidden = true; app.hidden = false; refreshBtn.hidden = false; signoutBtn.hidden = false;
      document.getElementById('tab-accounts').hidden = d.me.role !== 'super';
      document.getElementById('dash-head-note').textContent =
        'Signed in as ' + d.me.name + ', ' + d.me.roleLabel + '. Live from the workbook.';
      counts.innerHTML = [['Pending rides', d.counts.pendingRides], ['Rides shown', d.counts.rides],
        ['Pending volunteers', d.counts.pendingVolunteers], ['Pending settlement', d.counts.pendingSettlement]]
        .map(function (c) { return '<div><b>' + esc(c[1] || 0) + '</b><span>' + esc(c[0]) + '</span></div>'; }).join('');
      updated.textContent = 'Updated ' + d.updatedAt + ' Toronto. Refreshes every 30 seconds. New requests appear here.';
      render();
      if (state.tab === 'accounts') loadAccounts();
    }).catch(function () { updated.textContent = 'Refresh failed. Showing last loaded data.'; });
  }

  document.querySelectorAll('.dash-tabs button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.dash-tabs button').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on'); state.tab = btn.dataset.tab; render();
      if (state.tab === 'accounts') loadAccounts();
    });
  });
  search.addEventListener('input', render);

  function can(kind) {
    var role = state.me && state.me.role;
    var map = { ride_decision: ['super'], ride_assign: ['super', 'operations', 'regional'],
      ride_complete: ['super', 'operations', 'regional', 'welfare', 'facilitator'],
      volunteer_decision: ['volunteer_coordinator', 'operations'],
      settlement_decision: ['super', 'operations', 'welfare'],
      outbox_note: ['super', 'operations'] };
    return (map[kind] || []).indexOf(role) !== -1;
  }
  function action(kind, row, extra) {
    var body = { kind: kind, row: row }; Object.assign(body, extra || {});
    api('/api/admin-action', { method: 'POST', body: JSON.stringify(body) }).then(function (d) {
      updated.textContent = d.ok ? d.message : (d.message || 'Action failed.');
      if (d.ok) loadData();
    });
  }
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-kind]'); if (!b) return;
    var row = Number(b.dataset.row);
    if (b.dataset.kind === 'ride_assign') {
      action('ride_assign', row, { driver: document.getElementById('driver-' + row).value,
        welfare: document.getElementById('welfare-' + row).value });
    } else action(b.dataset.kind, row, { decision: b.dataset.decision || '' });
  });

  function card(title, lines, buttons) {
    return '<article class="dash-card"><h4>' + esc(title) + '</h4>' +
      lines.filter(Boolean).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') +
      (buttons ? '<div class="dash-btns">' + buttons + '</div>' : '') + '</article>';
  }
  function btn(label, kind, row, decision) {
    return '<button type="button" data-kind="' + kind + '" data-row="' + row +
      '" data-decision="' + decision + '">' + esc(label) + '</button>';
  }
  function render() {
    if (!state.data) return;
    var q = search.value.trim().toLowerCase();
    accountsPanel.hidden = state.tab !== 'accounts';
    list.hidden = state.tab === 'accounts';
    if (state.tab === 'accounts') return;
    var rows = state.data[state.tab] || [];
    if (q.length >= 2) rows = rows.filter(function (r) {
      return JSON.stringify(r).toLowerCase().indexOf(q) !== -1; });
    if (!rows.length) { list.innerHTML = '<p class="dash-note">Nothing here yet.</p>'; return; }
    list.innerHTML = rows.map(function (r) {
      if (state.tab === 'rides') {
        var b = '';
        if (can('ride_decision')) b += btn('Approve ride', 'ride_decision', r.row, 'approve') + btn('Decline', 'ride_decision', r.row, 'decline');
        if (can('ride_assign')) b += '<label>Driver <input id="driver-' + r.row + '" value="' + esc(r.driver) + '"></label>' +
          '<label>Welfare <input id="welfare-' + r.row + '" value="' + esc(r.welfare) + '"></label>' +
          '<button type="button" data-kind="ride_assign" data-row="' + r.row + '">Save assignment</button>';
        if (can('ride_complete')) b += btn('Mark completed', 'ride_complete', r.row, 'complete');
        return card(r.name || 'Ride request', [r.status + (r.rideStatus ? ' · ' + r.rideStatus : ''),
          [r.arrivalDate, r.arrivalTime, r.flight, r.airport].filter(Boolean).join(' · '),
          [r.city, r.province, r.university].filter(Boolean).join(' · '), r.dropoff,
          'Driver: ' + (r.driver || 'not assigned') + ' · Welfare: ' + (r.welfare || 'not assigned'),
          r.email, r.whatsapp], b);
      }
      if (state.tab === 'volunteers') {
        var vb = can('volunteer_decision')
          ? btn('Approve volunteer', 'volunteer_decision', r.row, 'approve') + btn('Decline', 'volunteer_decision', r.row, 'decline') : '';
        return card(r.name || 'Volunteer', [r.status, [r.role, r.city, r.school].filter(Boolean).join(' · '), r.email], vb);
      }
      if (state.tab === 'settlement') {
        var sb = can('settlement_decision')
          ? btn('Confirm', 'settlement_decision', r.row, 'confirm') + btn('Decline', 'settlement_decision', r.row, 'decline') : '';
        return card(r.name || 'Settlement', [r.status + ' · ' + r.reference,
          [r.date, r.time, r.mode, r.city].filter(Boolean).join(' · '), r.topics, r.email], sb);
      }
      var ob = can('outbox_note') ? btn('Mark checked', 'outbox_note', r.row, 'checked') : '';
      return card(r.subject || r.type || 'Email', [r.status + ' · ' + r.type + ' · ' + r.owner,
        'To: ' + r.to, r.reference, 'Claimed ' + r.claimedAt + (r.sentAt ? ' · Sent ' + r.sentAt : ''), r.notes], ob);
    }).join('');
  }

  function loadAccounts() {
    api('/api/admin-accounts').then(function (d) {
      var el = document.getElementById('accounts-list');
      if (!d.ok) { el.innerHTML = '<p class="dash-note">Accounts could not load.</p>'; return; }
      el.innerHTML = d.accounts.map(function (a) {
        return '<article class="dash-card"><h4>' + esc(a.name) + '</h4><p>' + esc(a.email) + '</p><p>' +
          esc(a.roleLabel) + (a.scope ? ' · ' + esc(a.scope) : '') + ' · ' + esc(a.status) +
          (a.mustChange ? ' · must change password' : '') + '</p>' +
          '<div class="dash-btns">' +
          '<button type="button" data-acct="reset" data-email="' + esc(a.email) + '">Reset password</button>' +
          (a.status === 'active'
            ? '<button type="button" data-acct="disable" data-email="' + esc(a.email) + '">Disable</button>'
            : '<button type="button" data-acct="enable" data-email="' + esc(a.email) + '">Enable</button>') +
          '<button type="button" data-acct="remove" data-email="' + esc(a.email) + '">Remove account</button>' +
          '</div></article>';
      }).join('');
      el.querySelectorAll('button[data-acct]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.dataset.acct === 'remove' && !confirm('Remove this admin account? They will be locked out.')) return;
          accountAction(b.dataset.acct, b.dataset.email);
        });
      });
    });
  }
  function accountAction(actionName, email, extra) {
    var body = { action: actionName, email: email }; Object.assign(body, extra || {});
    return api('/api/admin-accounts', { method: 'POST', body: JSON.stringify(body) }).then(function (d) {
      var msg = document.getElementById('account-message');
      if (!d.ok) { msg.textContent = d.message || 'Account action failed.'; return d; }
      msg.textContent = d.temporaryPassword
        ? 'Login details for ' + d.email + ' . Temporary password: ' + d.temporaryPassword + ' . Shown once, give it directly to the person.'
        : 'Done: ' + actionName + ' ' + email + '.';
      loadAccounts(); return d;
    });
  }
  document.getElementById('account-create').addEventListener('submit', function (e) {
    e.preventDefault();
    accountAction('create', document.getElementById('acct-email').value, {
      name: document.getElementById('acct-name').value,
      role: document.getElementById('acct-role').value,
      scope: document.getElementById('acct-scope').value });
  });

  api('/api/admin-session').then(function (d) {
    if (d.authenticated && !d.mustChange) openDashboard();
    else if (d.authenticated && d.mustChange) {
      locked('Change your temporary password to open the dashboard.');
      document.getElementById('login-form').hidden = true;
      document.getElementById('change-form').hidden = false;
    } else if (d.configured === false) {
      locked('Admin login setup is almost ready. Raphael completes the backend setup, then provides login details to each admin.');
    } else locked('Sign in with your approved login details. No dashboard data is loaded before sign in.');
  }).catch(function () { locked('Sign in with your approved login details.'); });
})();
