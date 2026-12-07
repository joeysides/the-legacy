/* The Legacy: easter eggs.
   Konami code (↑ ↑ ↓ ↓ ← → ← → B A) on any page sends Hopper hopping across
   the bottom of the screen, with a "boing" on every hop. */
(function () {
  // Find the Hopper image relative to this script, so it works on every page and in the preview
  var script = document.currentScript;
  var HOPPER = script ? new URL("../images/hopper-head.png", script.src).href : "";

  var CODE = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  var pos = 0, running = false;

  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return; // not while typing in search
    var k = (e.key || "").toLowerCase();
    if (k === CODE[pos]) {
      pos++;
      if (pos === CODE.length) { pos = 0; hop(); }
    } else {
      pos = k === CODE[0] ? 1 : 0;
    }
  });

  function hop() {
    if (running || !HOPPER || !document.body.animate) return;
    running = true;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var stage = document.createElement("div");
    stage.className = "rb-hopper";
    stage.setAttribute("aria-hidden", "true");
    stage.innerHTML = '<div class="rb-hopper-body"><img alt="" src="' + HOPPER + '"><span class="rb-hopper-say">Hop hop!</span></div><div class="rb-hopper-shadow"></div>';
    document.body.appendChild(stage);
    var body = stage.querySelector(".rb-hopper-body"), shadow = stage.querySelector(".rb-hopper-shadow"),
        say = stage.querySelector(".rb-hopper-say");

    function done() { stage.remove(); running = false; }

    if (reduce) {
      // Just peek up from the bottom and say hi, no hopping
      stage.style.left = "50%";
      var peek = body.animate([{ transform: "translateY(120%)" }, { transform: "translateY(0)", offset: 0.2 }, { transform: "translateY(0)", offset: 0.8 }, { transform: "translateY(120%)" }], { duration: 3000, easing: "ease-in-out" });
      say.style.opacity = 1;
      peek.onfinish = done;
      return;
    }

    var width = window.innerWidth, size = 72, hops = Math.max(5, Math.round(width / 220)), dur = hops * 620;
    // Travel across the screen at a steady pace
    var travel = stage.animate([{ transform: "translateX(" + (-size - 20) + "px)" }, { transform: "translateX(" + (width + 20) + "px)" }],
      { duration: dur, easing: "linear" });

    // Each hop: squash, spring up with a spin-wobble, land, squash
    var frames = [
      { transform: "translateY(0) scale(1.12, 0.88) rotate(0deg)", offset: 0 },
      { transform: "translateY(-95px) scale(0.94, 1.08) rotate(-12deg)", offset: 0.45, easing: "ease-in" },
      { transform: "translateY(0) scale(1.15, 0.85) rotate(4deg)", offset: 0.9 },
      { transform: "translateY(0) scale(1.12, 0.88) rotate(0deg)", offset: 1 }
    ];
    frames[0].easing = "ease-out";
    body.animate(frames, { duration: dur / hops, iterations: hops });
    bounces(hops, dur / hops);
    shadow.animate([
      { transform: "scale(1)", opacity: 0.45 }, { transform: "scale(0.55)", opacity: 0.15, offset: 0.45 }, { transform: "scale(1)", opacity: 0.45, offset: 0.9 }, { transform: "scale(1)", opacity: 0.45 }
    ], { duration: dur / hops, iterations: hops });
    // "Hop hop!" pops up for a moment partway across
    say.animate([{ opacity: 0, transform: "translate(-50%, 6px) scale(0.8)" }, { opacity: 1, transform: "translate(-50%, 0) scale(1)", offset: 0.1 }, { opacity: 1, transform: "translate(-50%, 0) scale(1)", offset: 0.85 }, { opacity: 0, transform: "translate(-50%, -4px) scale(0.9)" }],
      { duration: dur * 0.4, delay: dur * 0.3, fill: "both" });
    travel.onfinish = done;
  }

  // A springy "boing" as each hop takes off, and a soft thump as he lands.
  // Made by the browser (Web Audio), so there's no sound file to load.
  function bounces(count, period) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx;
    try { ctx = new AC(); } catch (e) { return; }
    if (ctx.state === "suspended" && ctx.resume) ctx.resume();
    var p = period / 1000, start = ctx.currentTime + 0.03;
    var master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);

    function boing(t) {
      [[1, "sine", 1], [2, "triangle", 0.25]].forEach(function (v) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = v[1];
        o.frequency.setValueAtTime(170 * v[0], t);
        o.frequency.exponentialRampToValueAtTime(520 * v[0], t + 0.11);
        o.frequency.exponentialRampToValueAtTime(330 * v[0], t + 0.26);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v[2], t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + 0.32);
      });
    }
    function thump(t) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(140, t);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.14);
    }
    for (var i = 0; i < count; i++) {
      boing(start + i * p);            // takes off at the start of each hop
      thump(start + i * p + 0.9 * p);  // lands at 90% of the hop
    }
    setTimeout(function () { if (ctx.close) ctx.close(); }, period * count + 600);
  }
})();

/* Searching for "water game" (or "watergame", "Water-Game", "the water game"...)
   floods the page with water from the bottom to the top, then it drains away. */
(function () {
  var flooding = false, lastHit = "";
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches("input.md-search__input, input[data-md-component='search-query']")) return;
    var q = (t.value || "").toLowerCase().replace(/[^a-z]/g, "");
    if (q.indexOf("watergame") === -1) { lastHit = ""; return; }
    if (q === lastHit) return;
    lastHit = q;
    flood();
  });

  function flood() {
    if (flooding || !document.body.animate) return;
    flooding = true;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var wrap = document.createElement("div");
    wrap.className = "rb-flood";
    wrap.setAttribute("aria-hidden", "true");
    var bubbles = "";
    for (var i = 0; i < 18; i++) {
      var size = 6 + Math.random() * 16;
      bubbles += '<span class="rb-bubble" style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + size.toFixed(0) + 'px;height:' + size.toFixed(0) +
        'px;animation-delay:' + (Math.random() * 2.5).toFixed(2) + 's;animation-duration:' + (2.2 + Math.random() * 2).toFixed(2) + 's"></span>';
    }
    wrap.innerHTML = '<div class="rb-flood-water"><div class="rb-wave rb-wave-back"></div><div class="rb-wave rb-wave-front"></div>' + bubbles +
      '<div class="rb-flood-msg">Water game confirmed?!</div></div>';
    document.body.appendChild(wrap);
    var water = wrap.querySelector(".rb-flood-water"), msg = wrap.querySelector(".rb-flood-msg");
    function done() { wrap.remove(); flooding = false; }

    if (reduce) {
      water.style.transform = "translateY(0)";
      var f = wrap.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], { duration: 7000 });
      f.onfinish = done;
      return;
    }
    // Rise to the top, slosh a little, hold, then drain back down
    // About 2.3 s to fill, ~6.5 s underwater with the message showing, ~2 s to drain
    var rise = water.animate([
      { transform: "translateY(100%)" },
      { transform: "translateY(-2%)", offset: 0.2, easing: "ease-in-out" },
      { transform: "translateY(1.5%)", offset: 0.24, easing: "ease-in-out" },
      { transform: "translateY(0)", offset: 0.27 },
      { transform: "translateY(0)", offset: 0.82, easing: "cubic-bezier(.5, 0, .75, 0)" },
      { transform: "translateY(100%)" }
    ], { duration: 11000, easing: "cubic-bezier(.3, .6, .3, 1)" });
    msg.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(0.7)" }, { opacity: 1, transform: "translate(-50%, -50%) scale(1)" }],
      { duration: 500, delay: 2300, fill: "both", easing: "cubic-bezier(.3, 1.5, .5, 1)" });
    msg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 8700, fill: "forwards" });
    rise.onfinish = done;
    splash(11);
  }

  // Synthesized water sound, timed to the animation: a rushing swell while the
  // water rises, a muffled underwater rumble with bubble pops while it holds,
  // then a gurgling drain. No audio file needed.
  function splash(total) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx;
    try { ctx = new AC(); } catch (e) { return; }
    if (ctx.resume) ctx.resume();
    var t0 = ctx.currentTime + 0.03;
    var master = ctx.createGain();
    master.gain.value = 0.45;
    master.connect(ctx.destination);

    // Two seconds of looping white noise to shape into water
    var buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var noise = ctx.createBufferSource();
    noise.buffer = buf; noise.loop = true;

    // Rush: low-pass noise that opens up as the water climbs, then closes off
    // (sounds muffled, like being underwater) once it reaches the top
    var lp = ctx.createBiquadFilter(), rush = ctx.createGain();
    lp.type = "lowpass"; lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(300, t0);
    lp.frequency.exponentialRampToValueAtTime(2600, t0 + 2.0);
    lp.frequency.exponentialRampToValueAtTime(380, t0 + 2.9);
    lp.frequency.setValueAtTime(380, t0 + 8.9);
    lp.frequency.exponentialRampToValueAtTime(1400, t0 + 9.6);
    lp.frequency.exponentialRampToValueAtTime(250, t0 + total);
    rush.gain.setValueAtTime(0.0001, t0);
    rush.gain.exponentialRampToValueAtTime(0.9, t0 + 1.6);
    rush.gain.exponentialRampToValueAtTime(0.35, t0 + 2.9);
    rush.gain.setValueAtTime(0.35, t0 + 8.9);
    rush.gain.exponentialRampToValueAtTime(0.7, t0 + 9.5);
    rush.gain.exponentialRampToValueAtTime(0.0001, t0 + total);
    noise.connect(lp); lp.connect(rush); rush.connect(master);

    // Gurgle while it drains: a wobbling band-pass sweeping downward
    var bp = ctx.createBiquadFilter(), gurgle = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
    bp.type = "bandpass"; bp.Q.value = 6;
    bp.frequency.setValueAtTime(900, t0 + 8.9);
    bp.frequency.exponentialRampToValueAtTime(220, t0 + total);
    lfo.frequency.value = 7; depth.gain.value = 180;
    lfo.connect(depth); depth.connect(bp.frequency);
    gurgle.gain.setValueAtTime(0.0001, t0);
    gurgle.gain.setValueAtTime(0.0001, t0 + 8.9);
    gurgle.gain.exponentialRampToValueAtTime(0.8, t0 + 9.4);
    gurgle.gain.exponentialRampToValueAtTime(0.0001, t0 + total);
    noise.connect(bp); bp.connect(gurgle); gurgle.connect(master);

    // Bubble pops: short sine "bloops" whose pitch shoots upward
    function bubble(t, f) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 2.6, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.1);
    }
    for (var b = 0; b < 26; b++) bubble(t0 + 0.6 + Math.random() * 9.6, 260 + Math.random() * 520);

    noise.start(t0); lfo.start(t0);
    noise.stop(t0 + total + 0.1); lfo.stop(t0 + total + 0.1);
    setTimeout(function () { if (ctx.close) ctx.close(); }, (total + 0.6) * 1000);
  }
})();


/* Drive Team pages: 10% of the time, "Auto ran wild!" and you have to hit the
   A-Stop before you can read the page. Add ?astop to a Drive Team page's
   address to see it every time (for testing). */
(function () {
  var script = document.currentScript;
  if (!/(^|\/)drive-team\//.test(location.pathname)) return;
  var forced = /[?&]astop\b/.test(location.search);
  if (!forced && Math.random() >= 0.1) return;
  var IMG = new URL("../images/a-stop.png", script.src).href;

  function show() {
    var o = document.createElement("div");
    o.className = "rb-astop";
    o.setAttribute("role", "alertdialog");
    o.setAttribute("aria-modal", "true");
    o.setAttribute("aria-labelledby", "rb-astop-title");
    o.innerHTML =
      '<div class="rb-astop-inner">' +
        '<div class="rb-astop-tag">Warning!</div>' +
        '<h1 id="rb-astop-title">Auto ran wild!</h1>' +
        '<p class="rb-astop-sub">Quick! Press the A-Stop!</p>' +
        '<button type="button" class="rb-astop-btn" aria-label="Press the A-Stop to continue"><img src="' + IMG + '" alt=""></button>' +
        '<p class="rb-astop-done" aria-live="polite"></p>' +
      '</div>';
    document.body.appendChild(o);
    document.documentElement.classList.add("rb-astop-lock");
    var btn = o.querySelector(".rb-astop-btn"), done = o.querySelector(".rb-astop-done");
    btn.focus({ preventScroll: true });
    btn.addEventListener("click", function () {
      if (o.classList.contains("rb-astop-pressed")) return;
      o.classList.add("rb-astop-pressed");
      done.textContent = "Auto disabled. Phew! Good reflexes.";
      setTimeout(function () {
        o.classList.add("rb-astop-out");
        setTimeout(function () { o.remove(); document.documentElement.classList.remove("rb-astop-lock"); }, 500);
      }, 1100);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
  else show();
})();

/* Searching for "high tide" / "hightide" / "4414" (any spacing or capitals, e.g.
   "High-Tide", "team 4414") sends a battery flying and spinning across the screen. */
(function () {
  var script = document.currentScript;
  var IMG = new URL("../images/battery-flying.png", script.src).href;
  var flying = false, lastHit = "";
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches("input.md-search__input, input[data-md-component='search-query']")) return;
    var q = (t.value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    if (q.indexOf("hightide") === -1 && q.indexOf("4414") === -1) { lastHit = ""; return; }
    if (q === lastHit) return;
    lastHit = q;
    fling();
  });

  function fling() {
    if (flying || !document.body.animate) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flying = true;
    var el = document.createElement("img");
    el.className = "rb-battery";
    el.src = IMG; el.alt = ""; el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    var w = window.innerWidth, h = window.innerHeight, size = Math.min(180, w * 0.3);
    el.style.width = size + "px";
    // Launch from the lower left, arc high across the screen, exit right; spin the whole way
    var fromLeft = Math.random() < 0.5 ? 1 : -1;   // sometimes fly the other way
    var x0 = fromLeft > 0 ? -size - 40 : w + 40, x1 = fromLeft > 0 ? w + 40 : -size - 40;
    var yBase = h * 0.75, yPeak = h * 0.12;
    var frames = [], steps = 12;
    for (var i = 0; i <= steps; i++) {
      var p = i / steps, x = x0 + (x1 - x0) * p, y = yBase - (yBase - yPeak) * 4 * p * (1 - p);
      frames.push({ transform: "translate(" + x.toFixed(0) + "px," + y.toFixed(0) + "px) rotate(" + (fromLeft * 1080 * p).toFixed(0) + "deg)" });
    }
    var a = el.animate(frames, { duration: 1500, easing: "linear" });
    a.onfinish = function () { el.remove(); flying = false; };
  }
})();

/* Cave: press ← ↑ → ← ↑ → (arrow keys) on any page for a 10-second cave scene
   with music. Hopper offers the team sword. Click or Esc ends it early. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var IMG = function (f) { return new URL("../images/" + f, script.src).href; };
  var AUDIO_JS = new URL("cave-audio.js", script.src).href;
  var CODE = ["arrowleft", "arrowup", "arrowright", "arrowleft", "arrowup", "arrowright"];
  var keys = [], open = false;

  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
    keys.push((e.key || "").toLowerCase());
    if (keys.length > CODE.length) keys.shift();
    if (keys.join() === CODE.join()) { keys = []; cave(); }
  });

  function music(cb) {
    if (window.RB_CAVE_AUDIO) return cb(window.RB_CAVE_AUDIO);
    var s = document.createElement("script");
    s.src = AUDIO_JS;
    s.onload = function () { if (window.RB_CAVE_AUDIO) cb(window.RB_CAVE_AUDIO); };
    document.head.appendChild(s);
  }

  function cave() {
    if (open) return;
    open = true;
    var el = document.createElement("div");
    el.className = "rb-cave";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "It's dangerous to go alone! Take this.");
    el.innerHTML =
      '<div class="rb-cave-scene">' +
        '<img class="rb-cave-frame" alt="" src="' + IMG("cave-a.png") + '">' +
        '<img class="rb-cave-frame rb-cave-frame--b" alt="" src="' + IMG("cave-b.png") + '">' +
        '<img class="rb-cave-sword" alt="" src="' + IMG("cave-sword.png") + '">' +
      '</div>' +
      '<p class="rb-cave-hint">Click or press Esc to close</p>';
    document.body.appendChild(el);

    var audio = null, timer, closing = false;
    music(function (src) {
      if (closing) return;
      audio = new Audio(src);
      audio.volume = 0.8;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    });

    function close() {
      if (closing) return;
      closing = true;
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey, true);
      if (audio) { audio.pause(); audio = null; }
      el.classList.add("rb-cave--out");
      setTimeout(function () { el.remove(); open = false; }, 450);
    }
    function onKey(e) { if (e.key === "Escape") { e.preventDefault(); close(); } }
    el.addEventListener("click", close);
    document.addEventListener("keydown", onKey, true);
    timer = setTimeout(close, 9600);
  }
})();

/* Electrical: click the lightning bolt beside the Electrical title and a
   shocked battery pops up from the bottom of the screen for a moment. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var SRC = new URL("../images/shocked-battery.svg", script.src).href;
  function setup() {
    var h1 = document.querySelector("h1#electrical");
    var bolt = h1 && h1.querySelector(".rb-title-icon");
    if (!bolt) return;
    new Image().src = SRC; // preload
    bolt.style.cursor = "pointer";
    var busy = false;
    bolt.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var el = document.createElement("img");
      el.className = "rb-shocked";
      el.alt = "";
      el.src = SRC;
      document.body.appendChild(el);
      var frames = reduce
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }]
        : [
            { transform: "translate(-50%, 105%)" },
            { transform: "translate(-50%, 8%)", offset: 0.14, easing: "ease-out" },
            { transform: "translate(-50%, 12%)", offset: 0.2 },
            { transform: "translate(-50%, 12%)", offset: 0.75, easing: "ease-in" },
            { transform: "translate(-50%, 105%)" }
          ];
      var a = el.animate(frames, { duration: 1500, fill: "both" });
      a.onfinish = function () { el.remove(); busy = false; };
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();

/* Game Analysis: click "traps" in the "Common traps" heading and Hopper
   pops in to warn you. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var SRC = new URL("../images/hopper-head.png", script.src).href;
  function setup() {
    var word = document.querySelector(".rb-trap");
    if (!word) return;
    var busy = false;
    word.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var el = document.createElement("div");
      el.className = "rb-trapper";
      el.setAttribute("role", "status");
      el.innerHTML = '<img alt="" src="' + SRC + '"><span class="rb-trapper-say">It’s a trap!</span>';
      document.body.appendChild(el);
      var frames = reduce
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "translate(-50%, -50%) scale(0.3) rotate(-12deg)" },
            { opacity: 1, transform: "translate(-50%, -50%) scale(1.08) rotate(3deg)", offset: 0.12, easing: "ease-out" },
            { opacity: 1, transform: "translate(-50%, -50%) scale(1) rotate(0deg)", offset: 0.2 },
            { opacity: 1, transform: "translate(-50%, -50%) scale(1) rotate(0deg)", offset: 0.82, easing: "ease-in" },
            { opacity: 0, transform: "translate(-50%, -50%) scale(0.6)" }
          ];
      var a = el.animate(frames, { duration: 1800, fill: "both" });
      a.onfinish = function () { el.remove(); busy = false; };
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
