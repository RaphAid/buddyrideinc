// Preview only: GitHub Pages has no /api backend, so form posts would 404.
// On the preview host/path, answer form posts locally with a clearly labelled
// preview success. Production hosts are untouched and use the real APIs.
(function () {
  var isPreview = /(^|\.)github\.io$/i.test(location.hostname) ||
    location.pathname.indexOf('/preview/') !== -1;
  if (!isPreview) return;
  var FORM_APIS = ['/api/ride-request', '/api/volunteer', '/api/settlement',
    '/api/partnership', '/api/vacancy'];
  var originalFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var path = url.split('?')[0];
    if (path === '/api/config') {
      return Promise.resolve(new Response(JSON.stringify({ ok: true, preview: true }),
        { status: 200, headers: { 'content-type': 'application/json' } }));
    }
    if (path === '/api/address') {
      return Promise.resolve(new Response(JSON.stringify({ ok: true, suggestions: [] }),
        { status: 200, headers: { 'content-type': 'application/json' } }));
    }
    if (FORM_APIS.indexOf(path) === -1 || !init || init.method !== 'POST') {
      return originalFetch(input, init);
    }
    var data = {};
    try { data = JSON.parse(init.body || '{}'); } catch (e) { data = {}; }
    var email = data.email || data.universityEmail || 'your email';
    var body = {
      ok: true,
      mode: 'direct',
      preview: true,
      duplicate: false,
      reference: 'PREVIEW-ONLY',
      effectiveEmail: email
    };
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve(new Response(JSON.stringify(body),
          { status: 200, headers: { 'content-type': 'application/json' } }));
      }, 350);
    });
  };
})();
