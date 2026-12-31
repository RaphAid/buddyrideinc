/* Ride form stable on phone, Raphael Dec 31 2026.
   Unwraps the phone value mirror inside the ride form only, so the
   text you see is the real input text and deleting works normally.
   Adds a big clear button to every text field plus Clear drop-off
   address. Suggestions flip up when the keyboard leaves no room
   below, instead of pushing the form around. */
(function () {
  var form = document.getElementById("rideForm");
  if (!form) return;

  function unwrapMirrors() {
    form.querySelectorAll(".br-value-wrap").forEach(function (wrap) {
      var input = wrap.querySelector("input");
      if (input) wrap.parentNode.insertBefore(input, wrap);
      wrap.remove();
    });
  }

  function labelOf(input) {
    var field = input.closest(".field");
    var span = field && field.querySelector(":scope > span");
    return span ? span.textContent.replace(/\s+/g, " ").trim() : input.name;
  }

  function syncClear(input) {
    var field = input.closest(".field");
    if (field) field.classList.toggle("has-value", !!input.value);
  }

  function addClear(input) {
    var field = input.closest(".field");
    if (!field || field.querySelector(".br-clear-btn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "br-clear-btn";
    btn.textContent = "\u00d7";
    btn.setAttribute("aria-label", "Clear " + labelOf(input));
    /* Keep focus and keyboard open while clearing. */
    btn.addEventListener("pointerdown", function (e) { e.preventDefault(); });
    btn.addEventListener("click", function () {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      syncClear(input);
      input.focus({ preventScroll: true });
    });
    field.appendChild(btn);
    input.addEventListener("input", function () { syncClear(input); });
    syncClear(input);
  }

  function init() {
    unwrapMirrors();
    form.querySelectorAll(".field input").forEach(function (input) {
      var t = (input.getAttribute("type") || "text").toLowerCase();
      if (["checkbox", "radio", "date", "time", "hidden", "file"].indexOf(t) > -1) return;
      addClear(input);
    });
    var title = form.querySelector(".address-title");
    if (title && !title.querySelector(".address-clear-all")) {
      var all = document.createElement("button");
      all.type = "button";
      all.className = "address-clear-all";
      all.textContent = "Clear drop-off address";
      all.addEventListener("pointerdown", function (e) { e.preventDefault(); });
      all.addEventListener("click", function () {
        ["dropoffLine1", "dropoffLine2", "dropoffCity", "dropoffProvince",
         "dropoffPostal", "dropoffCountry"].forEach(function (name) {
          var el = form.querySelector("[name=" + name + "]");
          if (!el) return;
          el.value = "";
          el.dispatchEvent(new Event("input", { bubbles: true }));
          syncClear(el);
        });
        var first = form.querySelector("[name=dropoffLine1]");
        if (first) first.focus({ preventScroll: true });
      });
      title.appendChild(all);
    }
  }

  /* Flip suggestions up when there is not enough room below the field
     inside the visible viewport (keyboard open). */
  function placeSuggest(box) {
    if (!box.classList.contains("open")) { box.classList.remove("drop-up"); return; }
    var field = box.closest(".field");
    if (!field) return;
    var vv = window.visualViewport;
    var viewBottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    var rect = field.getBoundingClientRect();
    var need = Math.min(box.scrollHeight || 264, 264) + 12;
    var up = rect.bottom + need > viewBottom && rect.top > need;
    if (box.classList.contains("drop-up") !== up) box.classList.toggle("drop-up", up);
  }
  /* No MutationObserver here: other page observers react to class
     changes and the combination can loop. Open boxes are placed on
     render and rechecked on the interval below. */

  /* Hide floating dock while typing so it never covers the form. */
  form.addEventListener("focusin", function () { document.body.classList.add("br-ride-typing"); });
  form.addEventListener("focusout", function () {
    setTimeout(function () {
      if (!form.contains(document.activeElement)) document.body.classList.remove("br-ride-typing");
    }, 60);
  });

  /* Drop-off address suggestions on the visible line 1 field.
     The older search was wired to the hidden dropoff field, so no
     suggestions ever showed. Picking one fills every part. */
  function initAddressSearch() {
    var input = form.querySelector("[name=dropoffLine1]");
    if (!input || input.dataset.brAddrSearch) return;
    input.dataset.brAddrSearch = "1";
    var combo = input.closest(".combo") || input.parentNode;
    var box = document.createElement("div");
    box.className = "suggest address-suggest";
    box.setAttribute("role", "listbox");
    combo.appendChild(box);
    var timer = null, seq = 0;
    function close() { box.classList.remove("open"); input.setAttribute("aria-expanded", "false"); }
    function render(list, note) {
      box.innerHTML = (note ? '<div class="none"></div>' : "") + list.map(function (d, i) {
        return '<button type="button" role="option" data-i="' + i + '"><span></span></button>';
      }).join("");
      if (note) box.querySelector(".none").textContent = note;
      box.querySelectorAll("button").forEach(function (btn, i) {
        var d = list[i];
        btn.querySelector("span").textContent = d.first || d.label;
        if (d.second) {
          var small = document.createElement("small");
          small.textContent = d.second;
          btn.querySelector("span").appendChild(small);
        }
        btn.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          if (window.BuddyRideFillAddress) window.BuddyRideFillAddress(d);
          else input.value = d.label;
          close();
          form.querySelectorAll(".field input").forEach(syncClear);
          input.focus({ preventScroll: true });
        });
      });
      box.classList.add("open");
      input.setAttribute("aria-expanded", "true");
      placeSuggest(box);
    }
    function search() {
      var q = input.value.trim();
      var my = ++seq;
      if (q.length < 4) { close(); return; }
      render([], "Searching addresses...");
      fetch("/api/address?q=" + encodeURIComponent(q))
        .then(function (r) { if (!r.ok) throw new Error("lookup"); return r.json(); })
        .then(function (data) {
          if (my !== seq) return;
          var found = (data.suggestions || []).filter(function (d) { return d.label; }).slice(0, 6);
          render(found, found.length ? "" : "No address match found. You can keep typing your drop-off address.");
        })
        .catch(function () {
          if (my === seq) render([], "Address suggestions are unavailable right now. You can type your full drop-off address.");
        });
    }
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(search, 350); });
    input.addEventListener("blur", function () { setTimeout(close, 180); });
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function start() { init(); initAddressSearch(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  /* phone-form-clean re-wraps on an interval; keep ride form unwrapped. */
  setInterval(function () {
    unwrapMirrors();
    form.querySelectorAll(".field input").forEach(syncClear);
    form.querySelectorAll(".suggest.open").forEach(placeSuggest);
  }, 600);
})();
