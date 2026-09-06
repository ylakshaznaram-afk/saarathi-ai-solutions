/* Saarathi AI — hero parallax bridge.
   The lattice iframe is pointer-events: none, so it never sees the cursor.
   This forwards a normalised pointer position and scroll offset to it.
   If it never runs, the lattice just keeps its own slow drift. */
(function () {
  "use strict";

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var x = 0, y = 0, scroll = 0, queued = false;

  function send() {
    queued = false;
    // the hero ecosystem on the home page, and the lattice on contact
    var frames = document.querySelectorAll('iframe[data-hero-3d], iframe[title="Agentic lattice"]');
    Array.prototype.forEach.call(frames, function (f) {
      if (f.contentWindow) {
        f.contentWindow.postMessage({ type: "saarathi-hero", x: x, y: y, scroll: scroll }, "*");
      }
    });
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(send);
  }

  addEventListener("pointermove", function (e) {
    x = (e.clientX / innerWidth) * 2 - 1;
    y = (e.clientY / innerHeight) * 2 - 1;
    queue();
  }, { passive: true });

  addEventListener("scroll", function () {
    scroll = Math.min(1, scrollY / Math.max(1, innerHeight));
    queue();
  }, { passive: true });
})();
