/* The Legacy: joystick input shaping demo (Software → Driver Input).
   Markup: <div class="rb-pid rb-input" data-input></div>
   Reads a real controller through the browser's Gamepad API when one is plugged in,
   otherwise uses an on-screen stick. Shows deadband (MathUtil.applyDeadband), response curves
   and a slew rate limiter (SlewRateLimiter), the same steps WPILib robot code uses. */
(function () {
  // Same math as MathUtil.applyDeadband(value, deadband, 1.0)
  function deadband(x, d) {
    if (Math.abs(x) <= d) return 0;
    return Math.sign(x) * (Math.abs(x) - d) / (1 - d);
  }
  function curve(x, k) { return k === 1 ? x : Math.sign(x) * Math.pow(Math.abs(x), k); }

  function colors() {
    var dark = (document.body.getAttribute("data-md-color-scheme") || "slate") === "slate";
    return dark ? { fg: "#e6e6e6", dim: "#8A8A8A", grid: "rgba(255,255,255,0.1)", raw: "#AFAFAF", out: "#5A68FF", dz: "rgba(255,145,0,0.18)", dzl: "#FF9100", pad: "#1d1e24" }
                : { fg: "#1f1f1f", dim: "#4E4E4E", grid: "rgba(0,0,0,0.1)", raw: "#8A8A8A", out: "#00078F", dz: "rgba(230,81,0,0.14)", dzl: "#E65100", pad: "#eef0f6" };
  }

  function build(root) {
    root.innerHTML =
      '<div class="rb-input-status" aria-live="polite"></div>' +
      '<div class="rb-input-row">' +
        '<div class="rb-input-col"><canvas class="rb-input-stick" aria-label="Joystick: drag the dot, or use a plugged-in controller\'s left stick"></canvas>' +
        '<div class="rb-pid-hint">Left stick, up and down. Drag the dot, or move a real controller.</div></div>' +
        '<div class="rb-input-col rb-input-wide"><canvas class="rb-input-curve" aria-label="Stick position versus what the robot gets"></canvas>' +
        '<canvas class="rb-input-time" aria-label="The last three seconds of stick input and robot output"></canvas></div>' +
      '</div>' +
      '<div class="rb-pid-stats rb-input-read" aria-live="off"></div>' +
      '<div class="rb-pid-sliders"></div>' +
      '<div class="rb-input-opts">' +
        '<span class="rb-input-label">Response curve</span>' +
        '<span class="rb-pid-presets" role="group" aria-label="Response curve"></span>' +
        '<label class="rb-pid-batt"><input type="checkbox" class="rb-input-drift"> Simulate stick drift</label>' +
      '</div>';
    var stick = root.querySelector(".rb-input-stick"), curveC = root.querySelector(".rb-input-curve"), timeC = root.querySelector(".rb-input-time");
    var status = root.querySelector(".rb-input-status"), read = root.querySelector(".rb-input-read");
    var driftBox = root.querySelector(".rb-input-drift");
    var visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(root);
    var cfg = { db: 0.1, curve: 2, slew: 3 }, raw = 0, slewOut = 0, hist = [], lastT = performance.now(), dragging = false, padIndex = null, onscreen = 0;

    var SL = [
      { key: "db", label: "Deadband", fmt: function (v) { return v.toFixed(2); }, min: 0, max: 0.3, step: 0.01, help: "Stick values this close to center count as zero" },
      { key: "slew", label: "Slew rate", fmt: function (v) { return v === 0 ? "off" : v.toFixed(1); }, min: 0, max: 10, step: 0.5, help: "Fastest the output may change, per second. Lower is smoother; 0 is off" }
    ];
    var sl = root.querySelector(".rb-pid-sliders"), inputs = {};
    SL.forEach(function (s) {
      var row = document.createElement("label"); row.className = "rb-pid-slider rb-prof-slider";
      row.innerHTML = '<span class="rb-pid-name">' + s.label + '</span><input type="range" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '"><output></output><span class="rb-pid-help">' + s.help + '</span>';
      var inp = row.querySelector("input"), out = row.querySelector("output");
      inp.value = cfg[s.key]; out.textContent = s.fmt(cfg[s.key]);
      inp.addEventListener("input", function () { cfg[s.key] = parseFloat(inp.value); out.textContent = s.fmt(cfg[s.key]); });
      sl.appendChild(row); inputs[s.key] = inp;
    });
    var cg = root.querySelector(".rb-input-opts .rb-pid-presets");
    [["Linear", 1], ["Squared", 2], ["Cubed", 3]].forEach(function (c) {
      var b = document.createElement("button"); b.type = "button"; b.className = "rb-pid-preset"; b.textContent = c[0];
      b.addEventListener("click", function () { cfg.curve = c[1]; Array.prototype.forEach.call(cg.children, function (x) { x.classList.toggle("is-on", x === b); }); });
      if (c[1] === cfg.curve) b.classList.add("is-on");
      cg.appendChild(b);
    });

    function setStatus() {
      status.innerHTML = padIndex !== null
        ? '<span class="rb-input-dot is-on"></span> Controller connected: using its left stick'
        : '<span class="rb-input-dot"></span> No controller found: drag the on-screen stick. (Plug one in and press a button to use it.)';
    }
    window.addEventListener("gamepadconnected", function (e) { padIndex = e.gamepad.index; setStatus(); });
    window.addEventListener("gamepaddisconnected", function () { padIndex = null; setStatus(); });

    function stickFromPointer(e) {
      var r = stick.getBoundingClientRect(), cy = r.top + r.height / 2, rad = Math.min(r.width, r.height) * 0.38;
      onscreen = Math.max(-1, Math.min(1, -(e.clientY - cy) / rad));
    }
    stick.addEventListener("pointerdown", function (e) { dragging = true; stick.setPointerCapture(e.pointerId); stickFromPointer(e); });
    stick.addEventListener("pointermove", function (e) { if (dragging) stickFromPointer(e); });
    stick.addEventListener("pointerup", function () { dragging = false; onscreen = 0; });
    stick.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") { onscreen = Math.min(1, onscreen + 0.1); e.preventDefault(); }
      if (e.key === "ArrowDown") { onscreen = Math.max(-1, onscreen - 0.1); e.preventDefault(); }
    });
    stick.tabIndex = 0;

    function size(c) {
      var r = c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, x = c.getContext("2d");
      if (c.width !== Math.round(r.width * dpr) || c.height !== Math.round(r.height * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, r.width, r.height); x.font = "11px Roboto, sans-serif";
      return { x: x, w: r.width, h: r.height };
    }

    function frame(now) {
      var dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
      // Read the stick: a real controller if there is one, else the on-screen stick
      var pads = navigator.getGamepads ? navigator.getGamepads() : [];
      if (padIndex === null) for (var i = 0; i < pads.length; i++) if (pads[i]) { padIndex = pads[i].index; setStatus(); break; }
      var pad = padIndex !== null ? pads[padIndex] : null;
      if (pad && pad.axes && pad.axes.length > 1) raw = -pad.axes[1];  // up is negative on controllers, like getLeftY()
      else {
        // Released sticks spring back to center, and a drifting stick rests slightly off center
        if (!dragging) onscreen *= Math.pow(0.0005, dt);
        raw = onscreen + (driftBox.checked && !dragging ? 0.06 : 0);
      }
      raw = Math.max(-1, Math.min(1, raw));
      var shaped = curve(deadband(raw, cfg.db), cfg.curve);
      // SlewRateLimiter: limit how fast the output can change
      if (cfg.slew > 0) { var maxStep = cfg.slew * dt; slewOut += Math.max(-maxStep, Math.min(maxStep, shaped - slewOut)); } else slewOut = shaped;
      hist.push({ t: now, raw: raw, out: slewOut });
      while (hist.length && now - hist[0].t > 3000) hist.shift();
      if (visible) draw(shaped);
      read.innerHTML = '<span><b>Stick</b> ' + raw.toFixed(2) + '</span><span><b>After deadband + curve</b> ' + shaped.toFixed(2) + '</span><span><b>Robot gets</b> ' + slewOut.toFixed(2) + '</span>';
      if (root.isConnected) requestAnimationFrame(frame);
    }

    function draw(shaped) {
      var c = colors();
      // Stick
      var S = size(stick), cx = S.w / 2, cy = S.h / 2, rad = Math.min(S.w, S.h) * 0.38, g = S.x;
      g.fillStyle = c.pad; g.beginPath(); g.arc(cx, cy, rad + 10, 0, Math.PI * 2); g.fill();
      g.strokeStyle = c.grid; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.stroke();
      g.fillStyle = c.dz; g.fillRect(cx - rad, cy - rad * cfg.db, rad * 2, rad * cfg.db * 2);
      g.strokeStyle = c.grid; g.beginPath(); g.moveTo(cx, cy - rad); g.lineTo(cx, cy + rad); g.stroke();
      g.fillStyle = c.raw; g.beginPath(); g.arc(cx, cy - raw * rad, 13, 0, Math.PI * 2); g.fill();
      g.fillStyle = c.dim; g.textAlign = "center"; g.textBaseline = "top"; g.fillText("Deadband", cx, cy + rad * cfg.db + 3);

      // Curve: stick position (x) to what the robot gets (y)
      var C = size(curveC), q = C.x, pad = 30, w = C.w - pad - 10, h = C.h - 30;
      var X = function (v) { return pad + (v + 1) / 2 * w; }, Y = function (v) { return 8 + (1 - (v + 1) / 2) * h; };
      q.strokeStyle = c.grid; q.lineWidth = 1;
      [-1, 0, 1].forEach(function (v) { q.beginPath(); q.moveTo(X(-1), Y(v)); q.lineTo(X(1), Y(v)); q.stroke(); q.beginPath(); q.moveTo(X(v), Y(-1)); q.lineTo(X(v), Y(1)); q.stroke(); });
      q.fillStyle = c.dz; q.fillRect(X(-cfg.db), Y(1), X(cfg.db) - X(-cfg.db), h);
      q.strokeStyle = c.grid; q.setLineDash([4, 4]); q.beginPath(); q.moveTo(X(-1), Y(-1)); q.lineTo(X(1), Y(1)); q.stroke(); q.setLineDash([]);
      q.strokeStyle = c.out; q.lineWidth = 2.5; q.beginPath();
      for (var i = 0; i <= 120; i++) { var v = -1 + i / 60, o = curve(deadband(v, cfg.db), cfg.curve); if (i) q.lineTo(X(v), Y(o)); else q.moveTo(X(v), Y(o)); }
      q.stroke();
      q.fillStyle = c.out; q.beginPath(); q.arc(X(raw), Y(shaped), 5, 0, Math.PI * 2); q.fill();
      q.fillStyle = c.dim; q.textAlign = "center"; q.textBaseline = "top"; q.fillText("Stick position", pad + w / 2, 8 + h + 6);
      q.save(); q.translate(10, 8 + h / 2); q.rotate(-Math.PI / 2); q.textBaseline = "middle"; q.fillText("Output", 0, 0); q.restore();

      // Time strip: last 3 seconds
      var Tm = size(timeC), z = Tm.x, tw = Tm.w - 12, th = Tm.h - 20, now = hist.length ? hist[hist.length - 1].t : 0;
      var TX = function (t) { return 6 + tw * (1 - (now - t) / 3000); }, TY = function (v) { return 4 + (1 - (v + 1) / 2) * th; };
      z.strokeStyle = c.grid; z.lineWidth = 1; z.beginPath(); z.moveTo(6, TY(0)); z.lineTo(6 + tw, TY(0)); z.stroke();
      function trace(key, col, wd) { z.strokeStyle = col; z.lineWidth = wd; z.beginPath(); hist.forEach(function (p, k) { if (k) z.lineTo(TX(p.t), TY(p[key])); else z.moveTo(TX(p.t), TY(p[key])); }); z.stroke(); }
      trace("raw", c.raw, 1.5); trace("out", c.out, 2.5);
      z.fillStyle = c.dim; z.textAlign = "left"; z.textBaseline = "bottom"; z.fillText("Last 3 seconds: gray = stick, blue = robot gets", 6, Tm.h - 1);
    }

    setStatus();
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { /* still interactive; no decorative motion */ }
    requestAnimationFrame(frame);
  }
  function init() { document.querySelectorAll("[data-input]").forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
