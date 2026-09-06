/* Saarathi AI — mobile menu.
   Builds the phone menu from the links already in the header, so the nav is
   only maintained in one place. Paired with mobile.css.

   The exported build is a runtime-compiled template: _ds_bundle.js rewrites
   the DOM after deferred scripts run, which throws away anything injected
   too early. So this re-asserts the menu whenever it goes missing. */
(function () {
  "use strict";

  var BURGER = '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function build() {
    if (document.querySelector(".m-burger")) return true;

    // Only the home page carries data-om-nav; the other four use a plain <nav>.
    var nav = document.querySelector("header nav") || document.querySelector("nav[data-om-nav]");
    var bar = nav && nav.querySelector(":scope > div");
    if (!nav || !bar) return false;

    // Hosts rewrite the hrefs (Netlify serves /contact, not contact.html), so
    // the links row and CTA are found by position: first anchor is the
    // wordmark, last anchor is the call to action.
    var row = null, cta = null, anchors = [];
    Array.prototype.forEach.call(bar.children, function (el) {
      if (el.tagName === "SPAN" && !row) row = el;
      if (el.tagName === "A") anchors.push(el);
    });
    if (anchors.length > 1) cta = anchors[anchors.length - 1];

    var items = [];
    if (row) {
      Array.prototype.forEach.call(row.querySelectorAll("a"), function (a) {
        items.push({ href: a.getAttribute("href"), text: a.textContent.trim() });
      });
    }
    if (cta) items.push({ href: cta.getAttribute("href"), text: cta.textContent.trim(), cta: true });
    if (!items.length) return false;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "m-burger";
    btn.setAttribute("aria-label", "Open menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = BURGER;
    bar.appendChild(btn);

    var panel = document.createElement("div");
    panel.className = "m-panel";
    panel.innerHTML = items.map(function (i) {
      return '<a href="' + i.href + '"' + (i.cta ? ' class="m-cta"' : "") + ">" + i.text + "</a>";
    }).join("");
    nav.appendChild(panel);

    function setOpen(open) {
      panel.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = open ? CLOSE : BURGER;
    }

    btn.addEventListener("click", function () {
      setOpen(!panel.classList.contains("open"));
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setOpen(false);
    });
    return true;
  }

  build();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  }
  window.addEventListener("load", build);
  [100, 300, 700, 1400, 2500, 4000].forEach(function (ms) { setTimeout(build, ms); });

  // Re-assert after any later re-render of the page.
  if (window.MutationObserver) {
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; build(); });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
