/* Phone form full details, Raphael Dec 30 09:00 Toronto.
   A single line input cuts long values off on a phone. On phone widths
   each text input gets a wrapping mirror under it: the full value shows
   over two or three lines and the field grows. Tapping the field focuses
   the real input at 16px, so iOS does not zoom, and typing works as before.
   Desktop is untouched. */
(function () {
  var mq = window.matchMedia("(max-width:700px)");
  var mirrors = [];

  function sync(item) {
    var v = item.input.value;
    if (v) {
      if (item.mirror.textContent !== v) item.mirror.textContent = v;
      item.mirror.classList.remove("is-placeholder");
    } else {
      var ph = item.input.getAttribute("placeholder") || "";
      if (item.mirror.textContent !== ph) item.mirror.textContent = ph;
      item.mirror.classList.add("is-placeholder");
    }
  }

  function wrap(input) {
    if (input.dataset.brMirror) return;
    input.dataset.brMirror = "1";
    var wrapEl = document.createElement("span");
    wrapEl.className = "br-value-wrap";
    input.parentNode.insertBefore(wrapEl, input);
    wrapEl.appendChild(input);
    var mirror = document.createElement("span");
    mirror.className = "br-value-mirror";
    mirror.setAttribute("aria-hidden", "true");
    wrapEl.appendChild(mirror);
    var item = { input: input, mirror: mirror };
    mirrors.push(item);
    ["input", "change", "blur"].forEach(function (ev) {
      input.addEventListener(ev, function () { sync(item); });
    });
    sync(item);
  }

  function fitSelect(sel) {
    if (!mq.matches) { sel.style.removeProperty("font-size"); return; }
    var text = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : "";
    var avail = sel.clientWidth - 42;
    if (!text || avail < 60) return;
    var size = 16;
    var ctx = fitSelect.ctx || (fitSelect.ctx = document.createElement("canvas").getContext("2d"));
    while (size > 13) {
      ctx.font = "500 " + size + "px Inter, system-ui, sans-serif";
      if (ctx.measureText(text).width <= avail) break;
      size -= 0.5;
    }
    sel.style.setProperty("font-size", size + "px", "important");
  }

  function init() {
    var sel = ".booking .field input, #settlementForm .field input, #volunteerForm .field input," +
      "#partnerForm .field input, #vacancyForm .field input";
    document.querySelectorAll(sel).forEach(function (input) {
      var t = (input.getAttribute("type") || "text").toLowerCase();
      if (["checkbox", "radio", "date", "time", "hidden", "file", "submit", "button"].indexOf(t) > -1) return;
      wrap(input);
    });
    document.querySelectorAll(
      ".booking .field select, #settlementForm .field select, #volunteerForm .field select," +
      "#partnerForm .field select, #vacancyForm .field select"
    ).forEach(function (s) {
      if (!s.dataset.brFit) {
        s.dataset.brFit = "1";
        s.addEventListener("change", function () { fitSelect(s); });
        s.addEventListener("focus", function () { s.style.setProperty("font-size", "16px", "important"); });
        s.addEventListener("blur", function () { fitSelect(s); });
      }
      fitSelect(s);
    });
  }

  function syncAll() { mirrors.forEach(sync); }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
  /* Suggestion picks and auto filled fields set value in code, so keep
     mirrors in step. Cheap: text compare only, phone widths only. */
  setInterval(function () { init(); syncAll(); }, 500);
  document.addEventListener("click", function () { setTimeout(syncAll, 60); }, true);
  if (mq.addEventListener) mq.addEventListener("change", init);
})();
