/* ==========================================================================
   AZ Football — motion layer for the look previews (preview-1/2/3).
   Everything here is progressive: with prefers-reduced-motion the page is
   fully static and readable. Scroll work only touches elements that are on
   screen, and only writes transforms / CSS variables (no layout thrash).
   ========================================================================== */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  doc.classList.add("js");
  if (reduced) doc.classList.add("reduced");

  /* ---------- Split headline words so they can animate in one by one ---------- */
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span");
            w.className = "w";
            var inner = document.createElement("span");
            inner.textContent = part;
            inner.style.setProperty("--i", i++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== "BR") {
          walk(child);
        }
      });
    })(el);
  });

  /* ---------- Reveal on enter (also covers [data-split] and counters) ---------- */
  var revealables = document.querySelectorAll(".reveal, [data-split], [data-count]");
  // clip-path hides an element from IntersectionObserver, so watch its parent instead
  var clipParents = [];
  document.querySelectorAll(".clip-reveal").forEach(function (el) {
    var parent = el.parentElement;
    parent._clipKids = (parent._clipKids || []).concat(el);
    if (clipParents.indexOf(parent) < 0) clipParents.push(parent);
  });
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduced) { el.textContent = target + suffix; return; }
    var start = null, dur = 1400;
    function step(t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target._clipKids) e.target._clipKids.forEach(function (k) { k.classList.add("in"); });
        else e.target.classList.add("in");
        if (e.target.hasAttribute("data-count")) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
    revealables.forEach(function (el) { io.observe(el); });
    clipParents.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".clip-reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Header state + page progress ---------- */
  var header = document.querySelector(".site-header");
  var bar = document.querySelector(".progress-bar");

  /* ---------- Scroll-linked elements: only work on the ones in view ---------- */
  var speedEls = Array.prototype.slice.call(document.querySelectorAll("[data-speed]"));
  var progEls = Array.prototype.slice.call(document.querySelectorAll("[data-progress]"));
  var hscroll = Array.prototype.slice.call(document.querySelectorAll("[data-hscroll]"));
  var velEls = Array.prototype.slice.call(document.querySelectorAll("[data-velocity]"));
  var spinEls = Array.prototype.slice.call(document.querySelectorAll("[data-spin]"));
  var visible = new Set();

  if (!reduced && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      });
      queue();
    }, { rootMargin: "20% 0px 20% 0px" });
    speedEls.concat(progEls, hscroll, velEls, spinEls).forEach(function (el) { vio.observe(el); });
  } else {
    // Static fallback: everything finished, horizontal tracks scroll natively.
    progEls.forEach(function (el) { el.style.setProperty("--p", 1); });
    hscroll.forEach(function (el) { el.classList.add("hs-native"); });
  }

  function sizeHScroll() {
    hscroll.forEach(function (sec) {
      if (reduced) return;
      var track = sec.querySelector(".hs-track");
      var extra = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = (window.innerHeight + extra) + "px";
      sec._extra = extra;
    });
  }

  var lastY = window.scrollY, vel = 0, ticking = false;
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = doc.scrollHeight - vh;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (reduced) return;

    vel += ((y - lastY) - vel) * 0.25;
    lastY = y;

    visible.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (el.hasAttribute("data-speed")) {
        var s = parseFloat(el.getAttribute("data-speed"));
        var center = r.top + r.height / 2 - vh / 2;
        // undo our own transform's effect on the measurement
        var cur = el._ty || 0;
        var ty = -(center - cur) * s;
        el._ty = ty;
        el.style.transform = "translate3d(0," + ty.toFixed(1) + "px,0)";
      }
      if (el.hasAttribute("data-progress")) {
        // 0 when the element's top hits the bottom of the screen, 1 when its
        // bottom reaches the top (or "sticky" mode: 0..1 across its own height)
        var p = el.getAttribute("data-progress") === "sticky"
          ? -r.top / Math.max(1, r.height - vh)
          : (vh - r.top) / (vh + r.height);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }
      if (el.hasAttribute("data-hscroll")) {
        var k = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        var track = el.querySelector(".hs-track");
        track.style.transform = "translate3d(" + (-k * (el._extra || 0)).toFixed(1) + "px,0,0)";
        el.style.setProperty("--p", k.toFixed(4));
      }
      if (el.hasAttribute("data-velocity")) {
        var sk = Math.max(-8, Math.min(8, vel * 0.25));
        el.style.setProperty("--skew", sk.toFixed(2) + "deg");
        el.style.setProperty("--boost", Math.min(3, 1 + Math.abs(vel) * 0.04).toFixed(2));
      }
      if (el.hasAttribute("data-spin")) {
        el.style.setProperty("--spin", (y * 0.4).toFixed(1) + "deg");
        el.style.setProperty("--roll", (y * 0.15).toFixed(1) + "px");
      }
    });
    if (Math.abs(vel) > 0.1) queue(); // let the velocity ease back to 0
  }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", function () { sizeHScroll(); queue(); });
  window.addEventListener("load", function () { sizeHScroll(); queue(); });
  sizeHScroll();
  queue();

  /* ---------- Background videos: only play when allowed and on screen ---------- */
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
    v.muted = true;
    if (!("IntersectionObserver" in window)) { v.play().catch(function () {}); return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) v.play().catch(function () {}); else v.pause();
      });
    }).observe(v);
  });

  /* ---------- Pointer effects (desktop only) ---------- */
  if (reduced || !finePointer) return;

  // Tilt + spotlight cards
  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    var max = parseFloat(card.getAttribute("data-tilt")) || 8;
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      card.style.setProperty("--rx", ((0.5 - y) * max).toFixed(2) + "deg");
      card.style.setProperty("--ry", ((x - 0.5) * max).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });

  // Magnetic buttons
  document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
    btn.addEventListener("pointermove", function (e) {
      var r = btn.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = "translate(" + (dx * 0.25).toFixed(1) + "px," + (dy * 0.35).toFixed(1) + "px)";
    });
    btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
  });

  // Cursor glow that follows the pointer
  var glow = document.querySelector(".cursor-glow");
  if (glow) {
    var gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, running = false;
    function follow() {
      gx += (tx - gx) * 0.15; gy += (ty - gy) * 0.15;
      glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
      if (Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5) requestAnimationFrame(follow); else running = false;
    }
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      glow.classList.add("on");
      if (!running) { running = true; requestAnimationFrame(follow); }
    }, { passive: true });
  }

  // Torch: element gets --cx/--cy at the pointer
  document.querySelectorAll("[data-torch]").forEach(function (el) {
    var sel = el.getAttribute("data-torch");
    var ref = (sel && el.querySelector(sel)) || el;
    el.addEventListener("pointermove", function (e) {
      var r = ref.getBoundingClientRect();
      ref.style.setProperty("--cx", (e.clientX - r.left).toFixed(0) + "px");
      ref.style.setProperty("--cy", (e.clientY - r.top).toFixed(0) + "px");
      el.classList.add("torch-on");
    });
    el.addEventListener("pointerleave", function () { el.classList.remove("torch-on"); });
  });

  // Hero layers that drift with the pointer
  document.querySelectorAll("[data-pointer-scene]").forEach(function (scene) {
    var layers = scene.querySelectorAll("[data-depth]");
    scene.addEventListener("pointermove", function (e) {
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      layers.forEach(function (l) {
        var d = parseFloat(l.getAttribute("data-depth"));
        l.style.translate = (x * d).toFixed(1) + "px " + (y * d).toFixed(1) + "px";
      });
    });
  });
})();
