/* The Legacy: home-page countdown. Counts down to kickoff, then to the next
   event in extra.season (mkdocs.yml). Shows "happening now" during an event,
   and marks past events in the events table. */
(function () {
  function setup() {
    var box = document.querySelector(".rb-countdown");
    var events = [];
    try { events = JSON.parse(box ? box.getAttribute("data-season") : "[]") || []; } catch (e) { events = []; }

    // Mark past events in the table
    document.querySelectorAll(".rb-events tr[data-end]").forEach(function (tr) {
      var end = Date.parse(tr.getAttribute("data-end"));
      if (end && end < Date.now()) tr.classList.add("rb-ev-past");
    });
    if (!box || !events.length) return;

    var nameEl = box.querySelector(".rb-cd-name"), whenEl = box.querySelector(".rb-cd-when"),
        nowEl = box.querySelector(".rb-cd-now"), labelEl = box.querySelector(".rb-cd-label"),
        tiles = box.querySelector(".rb-cd-tiles"), units = {};
    box.querySelectorAll("[data-u]").forEach(function (el) { units[el.getAttribute("data-u")] = el; });

    function pick(now) {
      for (var i = 0; i < events.length; i++) {
        var e = events[i], s = Date.parse(e.start), en = Date.parse(e.end || e.start);
        if (now < s) return { e: e, state: "upcoming", t: s };
        if (now >= s && now < en) return { e: e, state: "now" };
      }
      return null;
    }
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    function tick() {
      var now = Date.now(), p = pick(now);
      if (!p) { box.hidden = true; return; }
      box.hidden = false;
      var title = p.e.name + (p.e.detail ? " (" + p.e.detail + ")" : "");
      if (p.state === "now") {
        labelEl.textContent = "Happening now";
        nameEl.textContent = title;
        tiles.hidden = true;
        nowEl.textContent = p.e.name === "Kickoff" ? "Good luck, Lutheran Roboteers!" : "Go Lutheran Roboteers! Follow along with the links under This season's events.";
        whenEl.textContent = p.e.dates;
        return;
      }
      labelEl.textContent = "Countdown to";
      nameEl.textContent = title;
      tiles.hidden = false; nowEl.textContent = "";
      whenEl.textContent = p.e.dates;
      var d = Math.max(0, p.t - now), sec = Math.floor(d / 1000);
      units.d.textContent = Math.floor(sec / 86400);
      units.h.textContent = pad(Math.floor(sec % 86400 / 3600));
      units.m.textContent = pad(Math.floor(sec % 3600 / 60));
      units.s.textContent = pad(sec % 60);
    }
    tick();
    setInterval(tick, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();

/* The Legacy: home-page "pizza tracker" season timeline. Stages come from
   extra.season events, with Preseason added before Kickoff and Build season
   added after it. The bar fills with time; finished stages get a check mark
   the current stage is outlined, and Dozer slides in with the bar and rocks where we are now (click him and he blushes). */
(function () {
  var TZ = "America/Chicago";
  function fmt(d, opts) { return new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: TZ }, opts)).format(d); }
  function span(s, e) {
    var a = new Date(s), b = new Date(Date.parse(e) - 1);
    var m1 = fmt(a, { month: "short" }), m2 = fmt(b, { month: "short" });
    var d1 = fmt(a, { day: "numeric" }), d2 = fmt(b, { day: "numeric" });
    if (m1 === m2 && d1 === d2) return m1 + " " + d1;
    return m1 === m2 ? m1 + " " + d1 + "–" + d2 : m1 + " " + d1 + "–" + m2 + " " + d2;
  }
  function setup() {
    var box = document.querySelector(".rb-tracker"), src = document.querySelector(".rb-countdown");
    if (!box || !src) return;
    var events = [];
    try { events = JSON.parse(src.getAttribute("data-season")) || []; } catch (e) { return; }
    if (!events.length) return;

    // Build the stage list
    var stages = [], first = Date.parse(events[0].start);
    stages.push({ name: "Preseason", when: "Until " + fmt(new Date(first), { month: "short", day: "numeric" }), start: first - 120 * 864e5, end: first });
    events.forEach(function (e, i) {
      var s = Date.parse(e.start), en = Date.parse(e.end || e.start);
      stages.push({ name: e.name, when: span(e.start, e.end || e.start), start: s, end: en, maybe: !!e.if_qualified });
      if (e.name === "Kickoff" && events[i + 1]) {
        var nx = Date.parse(events[i + 1].start);
        stages.push({ name: "Build season", when: fmt(new Date(en), { month: "short" }) + "–" + fmt(new Date(nx), { month: "short" }), start: en, end: nx });
      }
    });

    box.style.setProperty("--rb-tr-n", stages.length);
    var list = box.querySelector(".rb-tr-stages"), fill = box.querySelector(".rb-tr-fill"), status = box.querySelector(".rb-tr-status");
    stages.forEach(function (st) {
      var li = document.createElement("li");
      li.className = "rb-tr-stage" + (st.maybe ? " rb-tr-maybe" : "");
      li.innerHTML = '<span class="rb-tr-dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></span>' +
        '<span class="rb-tr-name"></span><span class="rb-tr-when"></span>';
      li.querySelector(".rb-tr-name").textContent = st.name;
      li.querySelector(".rb-tr-when").textContent = st.when + (st.maybe ? " · Qualification Pending" : "");
      list.appendChild(li);
      st.el = li;
    });

    function update() {
      var now = Date.now(), n = stages.length, cur = 0;
      for (var i = 0; i < n; i++) if (now >= stages[i].start) cur = i;
      var last = stages[n - 1], done = now >= last.end;
      stages.forEach(function (st, i) {
        st.el.classList.toggle("rb-tr-done", done || i < cur);
        st.el.classList.toggle("rb-tr-current", !done && i === cur);
        if (!done && i === cur) st.el.setAttribute("aria-current", "step"); else st.el.removeAttribute("aria-current");
      });
      // Fill: stage nodes are evenly spaced; within the current stage, fill by elapsed time
      var frac = 0;
      if (done) frac = 1;
      else {
        var st = stages[cur], nextStart = cur < n - 1 ? stages[cur + 1].start : st.end;
        var part = Math.min(1, Math.max(0, (now - st.start) / Math.max(1, nextStart - st.start)));
        frac = (cur + (cur < n - 1 ? part : 0)) / (n - 1);
      }
      target = frac;
      if (started) place(frac);
      status.textContent = done ? "Season complete" : "Now: " + stages[cur].name;
      box.hidden = false;
    }
    // Slide the bar and Dozer in together, then let him rock in place.
    // Uses transforms (scale for the bar, translate for the logo) so it runs smoothly.
    var target = 0, started = false, anims = [];
    var rail = box.querySelector(".rb-tr-rail"), fillEl = box.querySelector(".rb-tr-fill"),
        marker = box.querySelector(".rb-tr-marker"), logo = marker.querySelector("img");
    function vertical() { return getComputedStyle(rail).width === "6px"; }
    function tf(f) {
      var v = vertical(), len = v ? rail.offsetHeight : rail.offsetWidth;
      return { fill: v ? "scaleY(" + f + ")" : "scaleX(" + f + ")",
               mark: v ? "translate3d(0," + (f * len).toFixed(1) + "px,0)" : "translate3d(" + (f * len).toFixed(1) + "px,0,0)" };
    }
    function place(f) {
      anims.forEach(function (a) { a.cancel(); }); anims = [];
      var t = tf(f); fillEl.style.transform = t.fill; marker.style.transform = t.mark;
    }
    function rock() {
      // Ease from upright into the first lean, then swing like a pendulum (slowest at each end)
      if (!logo.animate) return;
      var intro = logo.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(8deg)" }],
        { duration: 650, easing: "ease-in-out", fill: "forwards" });
      intro.onfinish = function () {
        logo.animate([{ transform: "rotate(8deg)" }, { transform: "rotate(-8deg)" }],
          { duration: 1300, easing: "ease-in-out", iterations: Infinity, direction: "alternate" });
        intro.cancel();
      };
    }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    update();
    place(0);
    function go() {
      started = true;
      if (reduce || !fillEl.animate) { place(target); return; }
      var from = tf(0), to = tf(target),
          opts = { duration: 1400, easing: "cubic-bezier(.22, .61, .36, 1)", fill: "forwards" };
      var a1 = fillEl.animate([{ transform: from.fill }, { transform: to.fill }], opts);
      var a2 = marker.animate([{ transform: from.mark }, { transform: to.mark }], opts);
      anims = [a1, a2];
      a2.onfinish = function () {
        fillEl.style.transform = to.fill; marker.style.transform = to.mark;
        a1.cancel(); a2.cancel(); anims = [];
      };
      setTimeout(rock, 1150); // start leaning as the slide eases to a stop
    }
    function start() { requestAnimationFrame(function () { requestAnimationFrame(go); }); }
    if (reduce) go();
    else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
      }, { threshold: 0.5 });
      io.observe(box);
    } else start();
    window.addEventListener("resize", function () { if (started && !anims.length) place(target); });
    // Click (or Enter/Space on) Dozer and he blushes for a moment
    var srcA = logo.getAttribute("src"), srcB = logo.getAttribute("data-alt-src"), blushT;
    if (srcB) {
      new Image().src = srcB; // preload
      var blush = function () {
        logo.src = srcB;
        clearTimeout(blushT);
        blushT = setTimeout(function () { logo.src = srcA; }, 1600);
      };
      marker.addEventListener("click", blush);
      marker.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blush(); } });
    }
    setInterval(update, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
