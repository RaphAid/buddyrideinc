/* BuddyRide modern interactive layer, Raphael 2026-12-29 12:19 Toronto.
   External file only, strict CSP safe, no inline handlers.
   Progressive enhancement: if this file fails, the site works as before.
   Reduced motion turns off reveal, smooth scroll and shimmer. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var phone = window.matchMedia("(max-width: 760px)");

  /* Scroll progress bar */
  var bar = document.createElement("div");
  bar.className = "br-scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  /* Back to top */
  var toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "br-to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.textContent = "↑";
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  document.body.appendChild(toTop);

  /* Sticky action bar, phone only, home page forms only.
     Hidden while ride or volunteer form is on screen, while the
     Student or Admin entry choice is open, or a form is expanded. */
  var sticky = null;
  if (document.getElementById("rideForm") && document.getElementById("volunteerForm")) {
    sticky = document.createElement("div");
    sticky.className = "br-sticky-actions";
    sticky.setAttribute("aria-label", "Quick actions");
    var book = document.createElement("a");
    book.className = "br-act-book"; book.href = "#rideForm"; book.textContent = "Book your ride";
    var vol = document.createElement("a");
    vol.className = "br-act-vol"; vol.href = "#volunteerForm"; vol.textContent = "Volunteer with us";
    sticky.appendChild(book); sticky.appendChild(vol);
    document.body.appendChild(sticky);
    document.body.classList.add("br-has-sticky");
  }
  var formVisible = false;
  function refreshSticky() {
    if (!sticky) return;
    var blocked = formVisible ||
      document.querySelector(".entry-overlay, .form-expanded, [data-form-expanded='true']");
    var pastHero = window.scrollY > 520;
    sticky.classList.toggle("br-show", phone.matches && pastHero && !blocked);
  }
  if (sticky && "IntersectionObserver" in window) {
    var seen = {};
    var formObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      formVisible = !!(seen.rideForm || seen.volunteerForm || seen.settlementForm || seen.partnerForm);
      refreshSticky();
    }, { threshold: 0.08 });
    ["rideForm", "volunteerForm", "settlementForm", "partnerForm"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) formObs.observe(el);
    });
  }

  /* One rAF-throttled scroll handler for progress, to-top, header, sticky */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
      toTop.classList.toggle("br-show", window.scrollY > 600);
      var header = document.querySelector("header, nav");
      if (header) header.classList.toggle("br-scrolled", window.scrollY > 8);
      refreshSticky();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* Scroll reveal with a small stagger inside each section.
     Content is visible by default; the hidden state is added here,
     only when motion is allowed and IntersectionObserver exists. */
  if (!reduced && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      "section > *, .card, .stat-card, .learn-card, .city-card, [data-reveal]");
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("br-in");
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    var perParent = new WeakMap();
    targets.forEach(function (el) {
      if (el.closest("form, header, nav, footer, .side-pane")) return;
      var n = perParent.get(el.parentElement) || 0;
      perParent.set(el.parentElement, n + 1);
      el.style.setProperty("--br-delay", Math.min(n, 5) * 70 + "ms");
      el.classList.add("br-reveal");
      revealObs.observe(el);
    });
    /* Safety: anything still hidden after 2.5s (odd layouts) shows anyway */
    setTimeout(function () {
      document.querySelectorAll(".br-reveal:not(.br-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add("br-in");
      });
    }, 2500);
  }

  /* Images fade in when loaded, only ones below the fold */
  if (!reduced) {
    document.querySelectorAll("img[loading='lazy']").forEach(function (img) {
      if (img.complete) return;
      img.classList.add("br-fade");
      img.addEventListener("load", function () { img.classList.add("br-loaded"); }, { once: true });
      img.addEventListener("error", function () { img.classList.add("br-loaded"); }, { once: true });
    });
  }

  /* Toast helper for small confirmations, example Link copied */
  var toast = document.createElement("div");
  toast.className = "br-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastTimer = null;
  window.BuddyRideToast = function (message) {
    toast.textContent = message;
    toast.classList.add("br-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("br-show"); }, 3200);
  };

  /* Skeleton helper for async areas. Returns a clear function. */
  window.BuddyRideSkeleton = function (container, lines) {
    if (!container) return function () {};
    container.setAttribute("aria-busy", "true");
    var wrap = document.createElement("div");
    wrap.className = "br-skeleton-lines";
    wrap.setAttribute("aria-hidden", "true");
    for (var i = 0; i < (lines || 3); i++) {
      var s = document.createElement("div");
      s.className = "br-skeleton";
      wrap.appendChild(s);
    }
    container.appendChild(wrap);
    return function () {
      container.removeAttribute("aria-busy");
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    };
  };
})();
