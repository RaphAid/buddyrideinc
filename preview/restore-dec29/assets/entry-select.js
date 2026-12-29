/* BuddyRide entry choice. Student sees main pages. Admin sees main pages plus admin access.
   Choice is remembered on this device and can be changed any time. Cosmetic only:
   the admin page itself still requires an approved admin login. */
(function () {
  var KEY = "buddyride_entry";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(v) {
    document.body.setAttribute("data-entry", v || "");
    document.querySelectorAll("[data-entry-label]").forEach(function (el) {
      el.textContent = v === "admin" ? "Admin view. Switch to Student" : "Student view. Switch to Admin";
    });
  }
  function build() {
    var overlay = document.createElement("div");
    overlay.className = "entry-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Choose Student or Admin");
    overlay.innerHTML =
      '<div class="entry-card">' +
      '<img src="buddyride-logo-transparent.png" alt="BuddyRide">' +
      "<h1>Welcome to BuddyRide</h1>" +
      "<p>Free airport rides and settlement guidance. How are you joining us today?</p>" +
      '<div class="entry-choices">' +
      '<button type="button" class="entry-choice" data-entry-pick="student"><strong>I am a student</strong><span>Book your free ride, settlement guidance and Learn pages.</span></button>' +
      '<button type="button" class="entry-choice admin" data-entry-pick="admin"><strong>I am an admin</strong><span>Main pages plus access to the BuddyRide admin page. Approved login required.</span></button>' +
      "</div>" +
      '<p class="entry-note">We remember your choice on this device. You can switch any time in the footer.</p>' +
      "</div>";
    document.body.appendChild(overlay);
    overlay.querySelectorAll("[data-entry-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = btn.getAttribute("data-entry-pick");
        set(v); apply(v); overlay.hidden = true;
        if (v === "admin") {
          var link = document.querySelector(".admin-access-btn");
          if (link) link.focus();
        }
      });
    });
    return overlay;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(location.search);
    var saved = get();
    apply(saved);
    var overlay = null;
    if (!saved || params.get("entry") === "choose") overlay = build();
    document.querySelectorAll("[data-entry-switch]").forEach(function (el) {
      el.addEventListener("click", function () {
        var next = get() === "admin" ? "student" : "admin";
        set(next); apply(next);
        if (overlay) overlay.hidden = true;
      });
    });
  });
})();
