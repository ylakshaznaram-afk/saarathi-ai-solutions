/* ============================================================
   Saarathi AI — language switching (EN / DE / NL).

   Why this shape. The exported build has no component layer and no
   template ids: every sentence sits inline in the five HTML files, and
   _ds_bundle.js recompiles the DOM from that markup after load and
   again on every state change. Adding data-i18n keys would have meant
   editing several thousand elements across those files, and any element
   the compiler rebuilt would lose them.

   So the dictionary is keyed by the English sentence itself, and this
   walks text nodes swapping what it recognises. That means the pages
   needed no markup changes at all, a string that is missing from the
   dictionary simply stays in English rather than turning into a broken
   key, and a new language is one more object in
   saarathi-translations.js.

   Translation is driven off English in both directions, via a reverse
   index built at load, so switching DE -> NL works without keeping any
   per-node state — which matters, because the compiler hands us fresh
   nodes whenever it likes.

   Paired with saarathi-i18n.css and saarathi-translations.js.
   ============================================================ */
(function () {
  "use strict";

  var LANGS = [
    { code: "en", label: "EN", name: "English" },
    { code: "de", label: "DE", name: "Deutsch" },
    { code: "nl", label: "NL", name: "Nederlands" }
  ];
  var STORE = "saarathi-lang";
  var DICT = window.SAARATHI_TRANSLATIONS || {};

  /* Reverse index: any translated string back to its English source, so
     a node already showing German can be re-read without knowing how it
     got that way. Built once. A translation that happens to equal its
     source is skipped, so it can never shadow a real entry. */
  var REV = Object.create(null);
  (function buildReverse() {
    for (var code in DICT) {
      var d = DICT[code];
      for (var en in d) if (d[en] && d[en] !== en && !REV[d[en]]) REV[d[en]] = en;
    }
  })();

  function supported(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return true;
    return false;
  }

  var current = "en";
  try {
    var saved = localStorage.getItem(STORE);
    if (saved && supported(saved)) current = saved;
  } catch (e) { /* private mode: stay on English for this visit */ }

  /* ---------- the translation itself ---------------------------------- */

  /* English in, the current language out. Exposed as SaarathiI18n.t for
     the two strings on the home page that are typed into the DOM one
     character at a time and so can never be matched as whole nodes. */
  function t(en, lang) {
    lang = lang || current;
    if (lang === "en") return en;
    var d = DICT[lang];
    return (d && d[en]) || en;
  }

  /* Whatever the node says now -> what it should say in `lang`. */
  function retarget(text, lang) {
    var en = REV[text] || text;
    return lang === "en" ? en : t(en, lang);
  }

  /* Only attributes that hold a sentence a person reads. Never href,
     never src, never a class, id, data-* or any style value. */
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];

  /* Element types whose text is code, not copy. */
  var OPAQUE = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, CODE: 1, PRE: 1 };

  function apply(lang, root) {
    root = root || document.body;
    if (!root) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p || OPAQUE[p.nodeName]) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !/\S/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var node;
    while ((node = walker.nextNode())) textNode(node, lang);

    for (var a = 0; a < ATTRS.length; a++) {
      var name = ATTRS[a], els = root.querySelectorAll("[" + name + "]");
      for (var i = 0; i < els.length; i++) attrOf(els[i], name, lang);
      /* querySelectorAll skips the root itself, and the root is exactly
         what the observer hands us when a single element is inserted. */
      if (root.nodeType === 1 && root.hasAttribute(name)) attrOf(root, name, lang);
    }
  }

  /* The two leaves of the work, split out so the observer can translate a
     single added node without walking anything. */

  /* Split off the surrounding whitespace and put it back untouched: the
     markup relies on it for word spacing between inline tags. */
  function textNode(node, lang) {
    var p = node.parentNode;
    if (!p || OPAQUE[p.nodeName]) return;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(node.nodeValue || "");
    if (!m[2]) return;
    var out = retarget(m[2], lang);
    if (out !== m[2]) node.nodeValue = m[1] + out + m[3];
  }

  function attrOf(el, name, lang) {
    var v = el.getAttribute(name);
    if (!v || !v.trim()) return;
    var to = retarget(v.trim(), lang);
    if (to !== v.trim()) el.setAttribute(name, to);
  }

  function setLang(code, persist) {
    if (!supported(code)) return;
    current = code;
    document.documentElement.setAttribute("lang", code);
    if (persist !== false) {
      try { localStorage.setItem(STORE, code); } catch (e) { /* ignore */ }
    }
    apply(code);
    syncUI();
  }

  /* ---------- the selector -------------------------------------------- */

  var CARET = '<svg class="lang-caret" viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M6 9l6 6 6-6"></path></svg>';

  function meta(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  function syncUI() {
    var uis = document.querySelectorAll("[data-lang-ui]");
    for (var i = 0; i < uis.length; i++) {
      var ui = uis[i];
      var code = ui.querySelector(".lang-code");
      if (code) code.textContent = meta(current).label;
      var opts = ui.querySelectorAll(".lang-opt");
      for (var k = 0; k < opts.length; k++) {
        opts[k].setAttribute("aria-selected", opts[k].getAttribute("data-code") === current ? "true" : "false");
      }
      var btn = ui.querySelector(".lang-btn");
      /* The control's own label says what it does and what is chosen,
         which a two-letter code alone does not. */
      if (btn) btn.setAttribute("aria-label", t("Language") + " — " + meta(current).name);
    }
  }

  function close(ui, focusBtn) {
    var menu = ui.querySelector(".lang-menu"), btn = ui.querySelector(".lang-btn");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (focusBtn) btn.focus();
  }

  function open(ui) {
    var menu = ui.querySelector(".lang-menu"), btn = ui.querySelector(".lang-btn");
    if (!menu || !menu.hidden) return;
    menu.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    var sel = menu.querySelector('.lang-opt[aria-selected="true"]') || menu.querySelector(".lang-opt");
    if (sel) sel.focus();
  }

  function build() {
    /* The header the phone menu also targets, so both agree on which
       nav is the real one when a page has more than one. */
    var nav = document.querySelector("header nav") || document.querySelector("nav[data-om-nav]");
    var bar = nav && nav.querySelector(":scope > div");
    if (!bar || bar.querySelector("[data-lang-ui]")) return !!bar;

    var ui = document.createElement("div");
    ui.className = "lang";
    ui.setAttribute("data-lang-ui", "");

    var opts = LANGS.map(function (l) {
      return '<li class="lang-opt" role="option" tabindex="-1" data-code="' + l.code +
             '" aria-selected="' + (l.code === current) + '">' +
             "<b>" + l.label + "</b><span>" + l.name + "</span></li>";
    }).join("");

    ui.innerHTML =
      '<button class="lang-btn" type="button" aria-haspopup="listbox" aria-expanded="false">' +
        '<span class="lang-code">' + meta(current).label + "</span>" + CARET +
      "</button>" +
      '<ul class="lang-menu" role="listbox" hidden>' + opts + "</ul>";

    /* Before the call to action, so the reading order stays
       wordmark -> sections -> language -> the one thing to click. */
    var cta = null, kids = bar.children;
    for (var i = kids.length - 1; i >= 0; i--) {
      if (kids[i].tagName === "A" && i > 0) { cta = kids[i]; break; }
    }
    if (cta) bar.insertBefore(ui, cta); else bar.appendChild(ui);

    var btn = ui.querySelector(".lang-btn"), menu = ui.querySelector(".lang-menu");

    btn.addEventListener("click", function () {
      menu.hidden ? open(ui) : close(ui, false);
    });

    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(ui); }
    });

    menu.addEventListener("click", function (e) {
      var o = e.target.closest && e.target.closest(".lang-opt");
      if (!o) return;
      setLang(o.getAttribute("data-code"));
      close(ui, true);
    });

    menu.addEventListener("keydown", function (e) {
      var list = Array.prototype.slice.call(menu.querySelectorAll(".lang-opt"));
      var at = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var next = at + (e.key === "ArrowDown" ? 1 : -1);
        if (next < 0) next = list.length - 1;
        if (next >= list.length) next = 0;
        list[next].focus();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (at > -1) { setLang(list[at].getAttribute("data-code")); close(ui, true); }
      } else if (e.key === "Escape") {
        e.preventDefault(); close(ui, true);
      } else if (e.key === "Tab") {
        close(ui, false);
      }
    });

    return true;
  }

  /* One document-level listener rather than one per rebuild: the
     compiler replaces the nav often enough that per-node teardown would
     be the thing most likely to leak. */
  document.addEventListener("click", function (e) {
    var uis = document.querySelectorAll("[data-lang-ui]");
    for (var i = 0; i < uis.length; i++) {
      if (!uis[i].contains(e.target)) close(uis[i], false);
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var uis = document.querySelectorAll("[data-lang-ui]");
    for (var i = 0; i < uis.length; i++) close(uis[i], false);
  });

  /* ---------- wiring ---------------------------------------------------
     Same re-assert as mobile.js and saarathi-scenes.js: the compiler
     rewrites the DOM after deferred scripts run and again on every state
     change, so both the selector and the translation have to be able to
     put themselves back. */
  function run() {
    build();
    if (current !== "en") apply(current);
    syncUI();
  }

  document.documentElement.setAttribute("lang", current);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  addEventListener("load", run);
  [80, 250, 600, 1400, 2600].forEach(function (ms) { setTimeout(run, ms); });

  if (window.MutationObserver) {
    var queued = false, pending = [];

    /* Only childList/subtree is observed, and applying only ever writes
       nodeValue and the four copy attributes — neither of which is a
       childList mutation — so this cannot retrigger itself.

       Crucially this translates only the nodes that were added, never the
       whole document. The home page's console demo types a character at a
       time and so mutates around 66 times a second; a full re-walk on each
       batch cost about a seventh of the main thread, which would have been
       a real regression on a page that was smooth before. */
    new MutationObserver(function (records) {
      for (var r = 0; r < records.length; r++) {
        var added = records[r].addedNodes;
        for (var i = 0; i < added.length; i++) {
          var n = added[i];
          if (n.nodeType === 1 || n.nodeType === 3) pending.push(n);
        }
      }
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        build();      // idempotent: returns immediately once the selector exists
        syncUI();
        for (var k = 0; k < pending.length; k++) {
          var n = pending[k];
          if (!n.isConnected) continue;
          if (n.nodeType === 3) textNode(n, current);
          else apply(current, n);
        }
        pending.length = 0;
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  window.SaarathiI18n = {
    t: t,
    get lang() { return current; },
    set: setLang,
    languages: LANGS
  };
})();
