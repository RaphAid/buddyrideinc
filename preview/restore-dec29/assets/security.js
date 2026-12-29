// BuddyRide form protection: timing trap + Cloudflare Turnstile when enabled.
// Dormant until TURNSTILE_SITE_KEY is set in Vercel (see web/SECURITY.md).
// The server only requires a Turnstile token when TURNSTILE_SECRET_KEY is
// also set, so the site keeps working before the keys are added.
(function () {
  var startedAt = Date.now();
  var token = '';
  var widgetIds = [];
  var originalFetch = window.fetch.bind(window);
  var FORM_APIS = ['/api/ride-request', '/api/volunteer', '/api/settlement', '/api/partnership', '/api/vacancy'];

  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var path = url.split('?')[0];
      if (init && init.method === 'POST' && FORM_APIS.indexOf(path) !== -1 && typeof init.body === 'string') {
        var data = JSON.parse(init.body);
        data.formStartedAt = startedAt;
        if (token) data.turnstileToken = token;
        init = Object.assign({}, init, { body: JSON.stringify(data) });
      }
    } catch (e) { /* never block a real submission on protection code */ }
    return originalFetch(input, init).then(function (r) {
      if (window.turnstile && widgetIds.length) {
        token = '';
        widgetIds.forEach(function (id) { try { window.turnstile.reset(id); } catch (e) {} });
      }
      return r;
    });
  };

  function renderWidgets(siteKey) {
    var forms = document.querySelectorAll('form');
    forms.forEach(function (form) {
      if (!form.querySelector('button[type="submit"], .form-submit')) return;
      var holder = document.createElement('div');
      holder.className = 'br-turnstile';
      var submit = form.querySelector('button[type="submit"], .form-submit');
      submit.parentNode.insertBefore(holder, submit);
      var id = window.turnstile.render(holder, {
        sitekey: siteKey,
        callback: function (t) { token = t; },
        'expired-callback': function () { token = ''; },
        'error-callback': function () { token = ''; }
      });
      widgetIds.push(id);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    originalFetch('/api/config').then(function (r) { return r.ok ? r.json() : null; }).then(function (cfg) {
      if (!cfg || !cfg.turnstileSiteKey) return;
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = function () { if (window.turnstile) renderWidgets(cfg.turnstileSiteKey); };
      document.head.appendChild(s);
    }).catch(function () { /* forms still work without it */ });
  });
})();
