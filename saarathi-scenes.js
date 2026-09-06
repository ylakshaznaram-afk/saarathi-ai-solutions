/* ============================================================
   Saarathi AI — scene system.

   Draws the site's section visuals. Every scene is built from the same
   handful of parts — an environment grid, pools of light, podium discs,
   data streams, glass panels and drifting motes — arranged differently
   per section, so the whole site reads as one ecosystem seen from
   several angles. The vocabulary deliberately echoes the hero's 3D
   scene: same gold, same blue, same podiums, same slow orbits.

   Why SVG rather than more WebGL: the hero already owns a WebGL
   context, and a browser will only give a page so many. Eleven more
   canvases would cost far more than they are worth for compositions
   this graphic. These are vector, weightless over the network (no image
   requests at all), sharp at any size, and every moving part is a CSS
   animation on the compositor.

   This file draws geometry and runs three small pieces of behaviour:
   a one-shot entrance, pointer parallax written as two custom
   properties, and pausing a scene's animations while it is off screen.
   There is no per-frame JavaScript in the steady state.

   The exported build is a runtime-compiled template: _ds_bundle.js
   rewrites the DOM after deferred scripts run and the story slider
   re-renders on every state change, so nothing here binds to a node it
   cannot rebuild, and every listener sits on the document.

   Paired with saarathi-scenes.css.
   ============================================================ */
(function () {
  "use strict";

  var W = 680, H = 440;                    // scene coordinate system
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= drawing vocabulary ============================= */

  /* Deterministic, so a scene is identical every time it is rebuilt —
     a re-render must not reshuffle the stars. */
  function rnd(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function attr(o) {
    var out = "";
    for (var k in o) if (o[k] !== null && o[k] !== undefined) out += " " + k + '="' + o[k] + '"';
    return out;
  }
  function tag(name, o, kids) {
    return "<" + name + attr(o) + ">" + (kids || "") + "</" + name + ">";
  }
  function n(v) { return Math.round(v * 10) / 10; }

  /* A pool of light. Two of these carry most of a scene's atmosphere. */
  function halo(x, y, r, kind, op) {
    return tag("circle", {
      cx: n(x), cy: n(y), r: n(r),
      fill: "url(#" + (kind === "blue" ? "sHaloBlue" : "sHaloGold") + ")",
      opacity: op == null ? .5 : op
    });
  }

  /* The environment floor: a grid in perspective, fading with distance.
     Present in every scene, which is the strongest single cue that the
     visuals share one space. */
  function grid(seed) {
    var r = rnd(seed), out = "", i, y, x, t;
    for (i = 0; i < 9; i++) {                       // receding horizontals
      t = i / 8;
      y = 250 + Math.pow(t, 1.9) * 205;
      out += tag("path", {
        class: i > 4 ? "s-grid" : "s-grid-far",
        d: "M" + n(-40 + t * -60) + " " + n(y) + " L" + n(W + 40 + t * 60) + " " + n(y),
        opacity: n(.12 + t * .5)
      });
    }
    for (i = 0; i <= 12; i++) {                     // converging verticals
      x = (i / 12) * W;
      out += tag("path", {
        class: "s-grid-far",
        d: "M" + n(W / 2 + (x - W / 2) * .34) + " 250 L" + n(W / 2 + (x - W / 2) * 1.75) + " 455",
        opacity: n(.10 + r() * .12)
      });
    }
    return out;
  }

  function motes(count, box, seed, kind, cls) {
    var r = rnd(seed), out = "", i, x, y, rad;
    for (i = 0; i < count; i++) {
      x = box[0] + r() * box[2];
      y = box[1] + r() * box[3];
      rad = .7 + r() * (kind === "near" ? 2.6 : 1.15);
      out += tag("circle", {
        class: (r() > .78 ? "s-mote-blue" : "s-mote") + " s-drift s-pulse " + (cls || ""),
        cx: n(x), cy: n(y), r: n(rad),
        style: "--i:" + i + ";--dur:" + n(7 + r() * 9) + "s" +
               ";--mx:" + n(-7 + r() * 14) + "px;--my:" + n(-9 + r() * 6) + "px" +
               ";--o1:" + n(.12 + r() * .2) + ";--o2:" + n(.45 + r() * .5)
      });
    }
    return out;
  }

  /* A podium: the recurring object of the whole system. The hero's four
     worlds stand on these, so every flat scene inherits their silhouette. */
  function disc(x, y, rx, opts) {
    opts = opts || {};
    var ry = rx * .30, o = "";
    o += halo(x, y - rx * .18, rx * 2.1, opts.kind, opts.haloOp == null ? .30 : opts.haloOp);
    o += tag("ellipse", { class: "s-disc", cx: n(x), cy: n(y), rx: n(rx), ry: n(ry) });
    o += tag("ellipse", { class: "s-disc-face", cx: n(x), cy: n(y - ry * .28), rx: n(rx * .84), ry: n(ry * .74) });
    o += tag("ellipse", {
      class: (opts.kind === "blue" ? "s-rim-blue" : "s-rim") + " s-pulse",
      cx: n(x), cy: n(y - ry * .5), rx: n(rx * .92), ry: n(ry * .8),
      style: "--i:" + (opts.i || 0) + ";--dur:" + n(opts.pulse || 5.2) + "s;--o1:.28;--o2:.72"
    });
    if (opts.label) o += tag("text", { class: "s-label", x: n(x), y: n(y + rx * .68), "text-anchor": "middle" }, opts.label);
    return o;
  }

  function core(x, y, r, kind, i) {
    return halo(x, y, r * 5.2, kind, .55) +
      tag("circle", {
        class: (kind === "blue" ? "s-core-blue" : "s-core") + " s-pulse",
        cx: n(x), cy: n(y), r: n(r),
        style: "--i:" + (i || 0) + ";--dur:3.8s;--o1:.62;--o2:1"
      });
  }

  /* A data stream: the path itself, plus particles riding it. The dash
     flow reads as direction; the particles read as payload. */
  function stream(d, kind, opts) {
    opts = opts || {};
    var o = tag("path", { class: (kind === "blue" ? "s-stream-b" : "s-stream") + " s-flow",
                          d: d, style: "--i:" + (opts.i || 0) + ";--dur:" + n(opts.flow || 7) + "s" }),
        count = opts.count == null ? 2 : opts.count, k;
    for (k = 0; k < count; k++) {
      o += tag("circle", {
        class: (kind === "blue" ? "s-mote-blue" : "s-mote") + " s-travel",
        r: n(opts.r || 2.2), cx: 0, cy: 0,
        style: "--path:path('" + d + "');--i:" + ((opts.i || 0) + k * 1.7) +
               ";--dur:" + n(opts.dur || 6.5) + "s"
      });
    }
    return o;
  }

  /* A pane of glass with a little structure on it. Never enough text to
     read — the point is the material, not a fake dashboard. */
  function panel(x, y, w, h, opts) {
    opts = opts || {};
    var o = tag("rect", { class: "s-panel", x: n(x), y: n(y), width: n(w), height: n(h), rx: 3 }),
        r = rnd(opts.seed || 7), i, ly;
    if (opts.bars) {
      for (i = 0; i < opts.bars; i++) {
        var bh = h * (.22 + r() * .58), bw = w / (opts.bars * 1.9);
        o += tag("rect", {
          class: (i % 3 === 2 ? "s-bar-blue" : "s-bar") + " s-rise s-detail",
          x: n(x + w * .12 + i * (w * .76 / opts.bars)), y: n(y + h - 7 - bh),
          width: n(bw), height: n(bh), rx: 1,
          style: "--i:" + i + ";--dur:" + n(6 + r() * 4) + "s;--h1:" + n(.5 + r() * .3) + ";--h2:1"
        });
      }
    }
    if (opts.lines) {
      for (i = 0; i < opts.lines; i++) {
        ly = y + h * (.26 + i * .22);
        o += tag("path", {
          class: "s-panel-line s-pulse s-detail",
          d: "M" + n(x + w * .14) + " " + n(ly) + " L" + n(x + w * (.30 + r() * .54)) + " " + n(ly),
          style: "--i:" + i + ";--dur:" + n(4.5 + r() * 3) + "s;--o1:.22;--o2:.7"
        });
      }
    }
    return o;
  }

  /* An orbital ellipse. The hero turns four of these around its core; the
     flat scenes borrow one or two so the family resemblance holds.

     The ellipse itself is held still and a bead is sent around it. Spinning
     a flattened ellipse about its centre instead — the obvious way — sweeps
     it like a wiper blade through a quarter of the frame, which is the one
     kind of motion this system must never have. */
  function ring(cx, cy, rx, ry, rot, opts) {
    opts = opts || {};
    var d = "M" + n(cx - rx) + " " + n(cy) +
            " a" + n(rx) + " " + n(ry) + " 0 1 0 " + n(rx * 2) + " 0" +
            " a" + n(rx) + " " + n(ry) + " 0 1 0 " + n(-rx * 2) + " 0",
        beads = "", k, count = opts.beads == null ? 1 : opts.beads;
    for (k = 0; k < count; k++) {
      beads += tag("circle", {
        class: (opts.kind === "blue" ? "s-core-blue" : "s-core") + " s-bead",
        cx: 0, cy: 0, r: 2, opacity: .85,
        style: "--path:path('" + d + "');--i:" + ((opts.i || 0) + k * 3.4) +
               ";--dur:" + n(opts.dur || 52) + "s"
      });
    }
    return tag("g", { transform: "rotate(" + n(rot) + " " + n(cx) + " " + n(cy) + ")" },
      tag("path", { class: opts.kind === "blue" ? "s-rim-blue" : "s-rim", d: d,
                    fill: "none", opacity: opts.op || .3 }) + beads);
  }

  function label(x, y, text, cls, anchor) {
    return tag("text", { class: "s-label " + (cls || ""), x: n(x), y: n(y),
                         "text-anchor": anchor || "middle" }, text);
  }

  /* The prompt bar. Several case studies begin with somebody typing a
     sentence, so it earns its place as a recurring object. */
  function prompt(x, y, w, text) {
    var h = 26;
    return tag("rect", { class: "s-panel", x: n(x), y: n(y), width: n(w), height: h, rx: 13 }) +
      tag("path", { class: "s-panel-line s-pulse", d: "M" + n(x + 13) + " " + n(y + 13) + " l0 -5 M" + n(x + 13) + " " + n(y + 13) + " l0 5 M" + n(x + 10) + " " + n(y + 13) + " l6 0",
                    style: "--dur:3.4s;--o1:.4;--o2:1" }) +
      tag("text", { class: "s-label s-label-gold", x: n(x + 26), y: n(y + 17), "text-anchor": "start" }, text) +
      tag("rect", { class: "s-bar s-pulse", x: n(x + w - 20), y: n(y + 8), width: 10, height: 10, rx: 2,
                    style: "--dur:3.4s;--o1:.35;--o2:.9" });
  }

  /* ================= the scenes ===================================== */
  /* Each returns the three depth planes. Keeping them to one shape —
     environment behind, subject in the middle, glints in front — is what
     makes the parallax read consistently across the whole site. */

  var SCENES = {

    /* 01 — UX research operations. Five manual touchpoints, now one
       chain a single agent walks, ending in an audit ledger. */
    workflow: function () {
      var pts = [[168, 318], [281, 300], [393, 281], [502, 261], [600, 240]],
          names = ["Eligibility", "List", "Invites", "Confirm", "Audit"],
          path = "M104 330 C130 326 140 322 168 318 S250 306 281 300 S360 288 393 281 S470 268 502 261 S575 246 600 240",
          mid = "", i;

      mid += prompt(58, 176, 186, "Run research invites");
      mid += stream("M151 202 C151 240 120 280 104 330", "gold", { flow: 6, dur: 5.4, count: 2, i: 0 });
      mid += stream(path, "gold", { flow: 8, dur: 9, count: 3, i: 1, r: 2.6 });
      for (i = 0; i < 5; i++) {
        mid += disc(pts[i][0], pts[i][1], 34, { label: names[i], i: i, pulse: 5 + i * .4 });
        mid += core(pts[i][0], pts[i][1] - 22, 2.6, i === 2 ? "blue" : "gold", i);
      }
      mid += panel(556, 108, 96, 84, { lines: 3, seed: 12 });
      mid += label(604, 100, "Audit trail", "s-label-gold");
      mid += stream("M600 240 C614 214 610 200 604 192", "blue", { flow: 5, dur: 4.6, count: 1, i: 2 });

      return {
        back: halo(400, 210, 300, "gold", .34) + halo(120, 380, 210, "blue", .30) + grid(3) +
              motes(26, [20, 60, 640, 330], 11) + ring(392, 268, 214, 62, -7, { dur: 68, op: .16 }),
        mid: mid,
        fore: motes(9, [10, 40, 660, 380], 29, "near", "s-detail")
      };
    },

    /* 02 — EdTech exam analytics. Five disconnected tools converging on
       one spine, then fanning out to the three groups who need it. */
    pipeline: function () {
      var src = [[92, 132], [82, 196], [96, 262], [86, 326], [104, 388]],
          out = [[606, 176], [614, 268], [600, 356]],
          outNames = ["Students", "Teachers", "Directors"],
          mid = "", i, d;

      for (i = 0; i < 5; i++) {
        d = "M" + src[i][0] + " " + src[i][1] + " C210 " + src[i][1] + " 246 260 300 260";
        mid += stream(d, i % 2 ? "blue" : "gold", { flow: 6 + i * .5, dur: 7 + i * .6, count: 1, i: i });
        mid += tag("rect", { class: "s-panel", x: n(src[i][0] - 30), y: n(src[i][1] - 15), width: 40, height: 30, rx: 3 });
        mid += core(src[i][0] - 10, src[i][1], 2.2, i % 2 ? "blue" : "gold", i);
      }
      mid += disc(348, 286, 62, { label: "One pipeline", i: 1, pulse: 4.6, haloOp: .5 });
      mid += core(348, 250, 5.4, "gold", 0);
      mid += ring(348, 262, 92, 27, 8, { dur: 44, op: .34 });
      mid += ring(348, 262, 122, 36, -14, { dur: 62, op: .2, kind: "blue", i: 1 });
      for (i = 0; i < 3; i++) {
        d = "M396 268 C470 268 500 " + out[i][1] + " " + out[i][0] + " " + out[i][1];
        mid += stream(d, i === 1 ? "gold" : "blue", { flow: 7, dur: 6.4 + i, count: 2, i: i });
        mid += disc(out[i][0], out[i][1], 26, { label: outNames[i], i: i, kind: i === 1 ? "gold" : "blue", pulse: 5.4 });
      }

      return {
        back: halo(348, 240, 300, "gold", .32) + halo(600, 300, 200, "blue", .26) + grid(5) +
              motes(24, [20, 60, 640, 330], 17),
        mid: mid,
        fore: motes(8, [10, 40, 660, 380], 31, "near", "s-detail")
      };
    },

    /* 03 — Sales performance analytics. One question, six agents, a
       governed warehouse, one answer. */
    query: function () {
      var mid = "", i, ax, ay, d;

      mid += prompt(46, 96, 208, "Why did West miss target?");
      for (i = 0; i < 6; i++) {
        ax = 268 + (i % 3) * 62;
        ay = 178 + Math.floor(i / 3) * 66;
        d = "M254 122 C300 " + n(130 + i * 9) + " " + n(ax - 40) + " " + n(ay) + " " + n(ax - 15) + " " + n(ay);
        mid += stream(d, i % 2 ? "gold" : "blue", { flow: 6, dur: 5.6 + i * .4, count: 1, i: i });
        mid += tag("ellipse", { class: "s-disc", cx: n(ax), cy: n(ay), rx: 15, ry: 15 });
        mid += core(ax, ay, 3, i % 2 ? "gold" : "blue", i);
      }
      mid += label(330, 148, "Six agents", "s-label-gold");

      /* the governed warehouse: a grid with one gate lit */
      var gx = 470, gy = 232;
      mid += disc(gx + 42, gy + 62, 74, { label: "Row-level security", i: 2, pulse: 6 });
      for (i = 0; i < 12; i++) {
        mid += tag("rect", {
          class: (i === 4 ? "s-bar" : "s-panel") + " s-pulse s-detail",
          x: n(gx + (i % 4) * 23), y: n(gy + Math.floor(i / 4) * 23), width: 17, height: 17, rx: 2,
          style: "--i:" + i + ";--dur:" + n(4 + (i % 5)) + "s;--o1:" + (i === 4 ? ".5" : ".18") + ";--o2:" + (i === 4 ? "1" : ".55")
        });
      }
      for (i = 0; i < 6; i++) {
        ax = 268 + (i % 3) * 62; ay = 178 + Math.floor(i / 3) * 66;
        mid += stream("M" + n(ax + 15) + " " + n(ay) + " C" + n(ax + 60) + " " + n(ay) + " " + (gx - 16) + " " + n(gy + 14) + " " + gx + " " + n(gy + 18),
                      "gold", { flow: 8, dur: 7 + i * .3, count: 1, i: i + 2 });
      }
      mid += panel(556, 118, 92, 74, { bars: 4, seed: 21 });
      mid += label(602, 110, "Answer", "s-label-gold");
      mid += stream("M566 238 C558 214 570 200 596 194", "blue", { flow: 5, dur: 4.8, count: 1, i: 1 });

      return {
        back: halo(430, 220, 300, "gold", .30) + halo(120, 150, 200, "blue", .28) + grid(9) +
              motes(24, [20, 60, 640, 330], 23) + ring(400, 300, 208, 60, 5, { dur: 74, op: .14 }),
        mid: mid,
        fore: motes(8, [10, 40, 660, 380], 37, "near", "s-detail")
      };
    },

    /* 04 — The two-week audit. Five readiness dimensions scored, with
       the honest answer sometimes being "not yet". */
    audit: function () {
      var cx = 396, cy = 258, R = 118, mid = "", i, a, x, y, poly = [], names =
        ["Data", "Process", "Risk", "Team", "Value"];

      for (i = 0; i < 5; i++) {
        a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
        x = cx + Math.cos(a) * R; y = cy + Math.sin(a) * R * .74;
        mid += tag("path", { class: "s-grid", d: "M" + n(cx) + " " + n(cy) + " L" + n(x) + " " + n(y), opacity: .4 });
        mid += label(n(cx + Math.cos(a) * (R + 26)), n(cy + Math.sin(a) * (R * .74 + 26) + 3), names[i], "s-label-gold");
        var s = [.86, .64, .48, .78, .92][i];
        poly.push(n(cx + Math.cos(a) * R * s) + "," + n(cy + Math.sin(a) * R * .74 * s));
        mid += core(x, y, 2.4, i === 2 ? "blue" : "gold", i);
      }
      for (i = 1; i <= 3; i++) {
        mid += tag("ellipse", { class: "s-grid-far", cx: n(cx), cy: n(cy), rx: n(R * i / 3), ry: n(R * .74 * i / 3), fill: "none", opacity: .3 });
      }
      mid += tag("polygon", { class: "s-score s-pulse", points: poly.join(" "), style: "--dur:7s;--o1:.55;--o2:.95" });
      mid += core(cx, cy, 4.6, "gold", 0);
      mid += ring(cx, cy, R + 44, (R + 44) * .30, -5, { dur: 58, op: .22 });
      mid += prompt(52, 92, 176, "Two-week audit");
      mid += stream("M140 118 C150 168 200 210 " + n(cx - R - 10) + " " + n(cy - 12), "gold", { flow: 8, dur: 8, count: 2, i: 0 });
      mid += panel(548, 300, 100, 74, { lines: 3, seed: 33 });
      mid += label(598, 292, "Scorecard", "s-label-gold");

      return {
        back: halo(cx, cy - 20, 290, "gold", .32) + halo(560, 340, 190, "blue", .24) + grid(13) +
              motes(22, [20, 60, 640, 330], 41),
        mid: mid,
        fore: motes(8, [10, 40, 660, 380], 43, "near", "s-detail")
      };
    },

    /* Closing band — one workflow handed over, still running. */
    handover: function () {
      var mid = "";
      mid += disc(236, 300, 58, { label: "We build it", i: 0, pulse: 5 });
      mid += core(236, 266, 5, "gold", 0);
      mid += disc(474, 288, 58, { label: "You run it", i: 1, kind: "blue", pulse: 5.6 });
      mid += core(474, 254, 5, "blue", 1);
      mid += stream("M284 262 C330 214 384 214 430 252", "gold", { flow: 6, dur: 5.4, count: 3, i: 0, r: 2.8 });
      mid += stream("M430 292 C384 330 330 330 284 300", "blue", { flow: 7, dur: 6.4, count: 2, i: 1 });
      mid += ring(236, 276, 96, 29, 9, { dur: 46, op: .26 });
      mid += ring(474, 264, 96, 29, -9, { dur: 54, op: .24, kind: "blue", i: 1 });
      mid += panel(300, 118, 108, 72, { bars: 5, seed: 51 });
      mid += label(354, 110, "Handover", "s-label-gold");

      return {
        back: halo(354, 236, 300, "gold", .32) + halo(150, 340, 200, "blue", .26) + grid(19) +
              motes(24, [20, 60, 640, 330], 53),
        mid: mid,
        fore: motes(8, [10, 40, 660, 380], 59, "near", "s-detail")
      };
    },

    /* Services band — one source asset, many governed variants. */
    media: function () {
      var mid = "", outs = [["Voice", 58], ["Subtitle", 132], ["Copy", 206]], i, d;
      mid += panel(60, 86, 116, 92, { bars: 4, seed: 61 });
      mid += label(118, 78, "One source", "s-label-gold");
      mid += disc(336, 140, 56, { label: "Review gate", i: 0, pulse: 4.8, haloOp: .48 });
      mid += core(336, 106, 5, "gold", 0);
      mid += ring(336, 118, 92, 27, 7, { dur: 48, op: .3 });
      mid += stream("M176 132 C238 132 262 134 282 136", "gold", { flow: 6, dur: 5, count: 2, i: 0 });
      for (i = 0; i < 3; i++) {
        d = "M390 136 C462 136 490 " + outs[i][1] + " 546 " + outs[i][1];
        mid += stream(d, i === 1 ? "gold" : "blue", { flow: 7, dur: 6 + i * .7, count: 2, i: i });
        mid += tag("rect", { class: "s-panel", x: 546, y: n(outs[i][1] - 21), width: 88, height: 42, rx: 3 });
        mid += label(590, n(outs[i][1] + 4), outs[i][0], i === 1 ? "s-label-gold" : "");
      }
      return {
        box: [680, 250],
        back: halo(340, 240, 300, "gold", .32) + halo(576, 300, 190, "blue", .26) + grid(23) +
              motes(22, [20, 60, 640, 330], 67),
        mid: mid,
        fore: motes(8, [10, 40, 660, 380], 71, "near", "s-detail")
      };
    },

    /* About — the one who steers. A course held through the turn, with
       the reins as two long arcs and the work moving along the path. */
    steer: function () {
      var course = "M42 372 C170 372 214 232 330 216 S520 236 646 150",
          mid = "";
      mid += tag("path", { class: "s-grid", d: course, opacity: .32 });
      mid += stream(course, "gold", { flow: 11, dur: 13, count: 4, i: 0, r: 2.8 });
      mid += stream("M60 300 C190 292 250 176 336 172", "blue", { flow: 9, dur: 10, count: 2, i: 1 });
      mid += stream("M60 424 C196 428 258 268 340 260", "blue", { flow: 9, dur: 11, count: 2, i: 2 });
      mid += disc(336, 216, 60, { label: "Saarathi", i: 0, pulse: 5.2, haloOp: .52 });
      mid += core(336, 180, 6, "gold", 0);
      mid += ring(336, 194, 100, 30, 10, { dur: 50, op: .3 });
      mid += ring(336, 194, 138, 42, -16, { dur: 72, op: .18, kind: "blue", i: 1 });
      mid += disc(596, 154, 34, { label: "Production", i: 1, kind: "blue", pulse: 6 });
      return {
        back: halo(336, 200, 310, "gold", .34) + halo(120, 380, 210, "blue", .28) + grid(29) +
              motes(26, [20, 60, 640, 330], 73),
        mid: mid,
        fore: motes(9, [10, 40, 660, 380], 79, "near", "s-detail")
      };
    },

    /* About — the founder. Deliberately the quietest scene on the site:
       an aperture and a monogram, because a person's place on a page
       should not be the busiest thing on it. */
    aperture: function () {
      var cx = 340, cy = 220, mid = "", i, a;
      for (i = 0; i < 6; i++) {
        a = i * 60;
        mid += tag("path", {
          class: "s-rim s-pulse",
          d: "M" + cx + " " + cy + " m0 -96 a96 96 0 0 1 83 48",
          transform: "rotate(" + a + " " + cx + " " + cy + ")",
          opacity: .3,
          style: "--i:" + i + ";--dur:8s;--o1:.16;--o2:.5"
        });
      }
      mid += tag("circle", { class: "s-disc", cx: cx, cy: cy, r: 66 });
      mid += halo(cx, cy, 150, "gold", .4);
      mid += ring(cx, cy, 118, 118, 0, { dur: 84, op: .2 });
      mid += ring(cx, cy, 150, 150, 0, { dur: 110, op: .12, kind: "blue", i: 1 });
      mid += tag("text", { class: "s-title", x: cx, y: cy + 6, "text-anchor": "middle",
                           style: "font-size:34px;letter-spacing:.06em" }, "PBK");
      /* No caption: the page already prints the name and the role directly
         under this frame, and saying "Founder" twice is worse than once. */
      return {
        back: halo(cx, cy, 300, "gold", .28) + motes(20, [40, 40, 600, 360], 83),
        mid: mid,
        fore: motes(6, [10, 40, 660, 380], 89, "near", "s-detail")
      };
    }
  };

  /* ================= assembly ======================================= */

  /* One set of gradients for the whole document, appended once. */
  function ensureDefs() {
    if (document.getElementById("saarathiSceneDefs")) return;
    var d = document.createElement("div");
    d.id = "saarathiSceneDefs";
    d.setAttribute("aria-hidden", "true");
    d.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    d.innerHTML =
      '<svg><defs>' +
      '<radialGradient id="sHaloGold"><stop offset="0" stop-color="#ffd79a" stop-opacity=".55"/>' +
      '<stop offset=".45" stop-color="#d6a052" stop-opacity=".17"/>' +
      '<stop offset="1" stop-color="#d6a052" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="sHaloBlue"><stop offset="0" stop-color="#9dc4ff" stop-opacity=".42"/>' +
      '<stop offset=".45" stop-color="#4c8dff" stop-opacity=".14"/>' +
      '<stop offset="1" stop-color="#4c8dff" stop-opacity="0"/></radialGradient>' +
      '</defs></svg>';
    document.body.appendChild(d);
  }

  /* The frames these scenes drop into range from roughly 4:3 (a slider
     slide) to nearly 4:1 (the services band). One fitting rule cannot
     serve both: "slice" fills the frame but crops a wide band down to a
     letterbox slit, and "meet" keeps everything but leaves dead space.

     So the planes are fitted differently. The environment slices, and
     therefore always reaches the edges — there is never a bare corner.
     The subject meets, and is therefore never cropped, whatever shape
     the frame turns out to be. Because the environment fills the frame
     behind it, the subject's letterboxing is invisible. */
  function plane(cls, body, fit, box) {
    return '<svg class="scene-layer ' + cls + '" viewBox="0 0 ' + (box ? box[0] : W) +
           ' ' + (box ? box[1] : H) +
           '" preserveAspectRatio="xMidYMid ' + (fit || "slice") +
           '" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  function build(el) {
    var name = el.getAttribute("data-scene"), make = SCENES[name];
    if (!make || el.hasAttribute("data-scene-built")) return;
    el.setAttribute("data-scene-built", "");
    var s = make();
    el.innerHTML =
      '<div class="scene-stage">' +
        plane("scene-back", s.back) +
        plane("scene-mid", s.mid, "meet", s.box) +
        plane("scene-fore", s.fore) +
      '</div>' +
      '<span class="scene-vignette" aria-hidden="true"></span>' +
      '<span class="scene-sweep" aria-hidden="true"></span>';
  }

  /* ================= behaviour ====================================== */

  /* Entrance state is module-level, not an attribute: a re-render hands
     us a fresh node, and replaying the entrance every time the slider
     changes story is exactly what we do not want. */
  var revealed = {};

  function reveal(el, name) {
    if (revealed[name]) { el.setAttribute("data-scene-in", ""); return; }
    revealed[name] = true;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.setAttribute("data-scene-in", ""); });
    });
  }

  /* One observer for the whole page. It plays the entrance once and then
     keeps only the cheap job: marking scenes idle while they are off
     screen, so their animations stop. */
  var io = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i], el = e.target;
      if (e.isIntersecting) {
        el.removeAttribute("data-scene-idle");
        reveal(el, el.getAttribute("data-scene"));
      } else {
        /* Unconditionally, including on the very first callback for a
           scene that was already off screen. Gating this on the entrance
           having played left every scene below the fold — the common
           case — animating from load until the reader happened to scroll
           past it once. Pausing is about visibility, not about whether
           the entrance has run. */
        el.setAttribute("data-scene-idle", "");
      }
    }
  }, { rootMargin: "120px 0px", threshold: 0 }) : null;

  /* ---------- pointer parallax ---------------------------------------
     Two eased custom properties; the stylesheet turns them into a tilt
     and per-plane travel. The loop runs only while the pointer is over a
     scene and while it eases back, then stops itself. */
  var EASE = .075, TILT = .62;
  var frame = null, rect = null, tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, last = null;

  function tick() {
    cx += (tx - cx) * EASE;
    cy += (ty - cy) * EASE;
    var settled = Math.abs(tx - cx) < .0015 && Math.abs(ty - cy) < .0015;
    if (settled) { cx = tx; cy = ty; }

    var el = frame || last;
    if (el && el.isConnected) {
      el.style.setProperty("--sx", cx.toFixed(4));
      el.style.setProperty("--sy", cy.toFixed(4));
    }
    if (settled && tx === 0 && ty === 0) { raf = 0; last = null; return; }
    raf = requestAnimationFrame(tick);
  }
  function start() { if (!raf) raf = requestAnimationFrame(tick); }

  function onMove(e) {
    var el = e.target && e.target.closest ? e.target.closest("[data-scene]") : null;
    if (!el) {
      if (frame) { tx = 0; ty = 0; last = frame; frame = null; rect = null; start(); }
      return;
    }
    if (el !== frame || !rect) { frame = el; last = el; rect = el.getBoundingClientRect(); }
    if (!rect.width || !rect.height) return;
    var nx = ((e.clientX - rect.left) / rect.width - .5) / TILT,
        ny = ((e.clientY - rect.top) / rect.height - .5) / TILT;
    tx = nx < -1 ? -1 : nx > 1 ? 1 : nx;
    ty = ny < -1 ? -1 : ny > 1 ? 1 : ny;
    start();
  }
  function release() {
    if (!frame && tx === 0 && ty === 0) return;
    tx = 0; ty = 0; last = frame || last; frame = null; rect = null; start();
  }

  /* ---------- wiring -------------------------------------------------
     One listener of each kind, on the document, for the life of the
     page: nothing to leak, and nothing to lose to a re-render. */
  if (!reduced) {
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerup", release, { passive: true });
    document.addEventListener("pointercancel", release, { passive: true });
    document.addEventListener("mouseleave", release, { passive: true });
    addEventListener("scroll", function () { rect = null; }, { passive: true });
    addEventListener("resize", function () { rect = null; }, { passive: true });
  }

  function scan() {
    var list = document.querySelectorAll("[data-scene]:not([data-scene-built])");
    if (!list.length) return;
    ensureDefs();
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      build(el);
      if (reduced || !io) reveal(el, el.getAttribute("data-scene"));
      else io.observe(el);
    }
  }

  /* The scenes arrive with the template, which may be compiled after
     this script runs and recompiled later — the same reason mobile.js
     re-asserts its menu on every mutation. */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
  else scan();
  addEventListener("load", scan);
  [100, 400, 1000, 2200].forEach(function (ms) { setTimeout(scan, ms); });

  if (window.MutationObserver) {
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; scan(); });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
