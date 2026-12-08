/* The Legacy: motion profiling demo (Software → Motion Profiling).
   Markup: <div class="rb-pid rb-prof" data-profile></div>
   Same made-up elevator as the PID demo. Compares a plain PID "jump" to a trapezoidal motion
   profile (like WPILib's TrapezoidProfile) with feedforward (like ElevatorFeedforward). */
(function () {
  var TOP = 1.2, AMAX = 20, DAMP = 2, GRAV = 3, DT = 0.02, T = 3;
  // Feedforward that exactly matches the model: u = kG + kV*v + kA*a
  var KG = 12 * GRAV / AMAX, KV = 12 * DAMP / AMAX, KA = 12 / AMAX;

  // One step of a trapezoidal profile (same idea as TrapezoidProfile.calculate)
  function profileStep(s, goal, vmax, amax) {
    var dx = goal - s.p, dir = dx >= 0 ? 1 : -1, dist = Math.abs(dx), v = s.v * dir;
    if (dist < 1e-4 && Math.abs(v) < 1e-3) return { p: goal, v: 0, a: 0 };
    var a;
    if (v * v / (2 * amax) >= dist - v * DT) a = -Math.min(amax * 1.05, v * v / (2 * Math.max(dist, 1e-6)));  // brake just enough
    else if (v < vmax) a = Math.min(amax, (vmax - v) / DT);                                                  // speed up
    else a = 0;                                                                                               // cruise
    var nv = Math.max(0, v + a * DT);
    var np = s.p + dir * (v + nv) / 2 * DT;
    if ((goal - np) * dir <= 0 || (nv < 0.02 && Math.abs(goal - np) < 0.002)) { np = goal; nv = 0; }
    return { p: np, v: nv * dir, a: (nv - v) / DT * dir };
  }

  function simulate(mode, goal, vmax, amax) {
    var x = 0, v = 0, last = goal, sp = { p: 0, v: 0, a: 0 };
    var out = { x: [], v: [], u: [], sp: [], sat: 0 };
    for (var n = 0; n < T / DT; n++) {
      var u;
      if (mode === "pid") {
        var e = goal - x, d = n ? (e - last) / DT : 0; last = e;
        u = 40 * e + 6 * d + KG;
        out.sp.push(goal);
      } else {
        sp = profileStep(sp, goal, vmax, amax);
        var e2 = sp.p - x, ev = sp.v - v;
        u = KG + KV * sp.v + KA * sp.a + 40 * e2 + 2 * ev;
        out.sp.push(sp.p);
      }
      if (Math.abs(u) > 12) out.sat++;
      u = Math.max(-12, Math.min(12, u));
      for (var s = 0; s < 10; s++) {
        var h = DT / 10, a = (u / 12) * AMAX - DAMP * v - GRAV;
        v += a * h; x += v * h;
        if (x <= 0) { x = 0; if (v < 0) v = 0; }
        if (x >= TOP) { x = TOP; if (v > 0) v = 0; }
      }
      out.x.push(x); out.v.push(v); out.u.push(u);
    }
    out.reach = null;
    for (var j = 0; j < out.x.length; j++) { var ok = true; for (var m = j; m < out.x.length; m++) if (Math.abs(out.x[m] - goal) > 0.02) { ok = false; break; } if (ok) { out.reach = (j + 1) * DT; break; } }
    out.peakV = Math.max.apply(null, out.v.map(Math.abs));
    out.peakA = 0;
    for (var q = 1; q < out.v.length; q++) out.peakA = Math.max(out.peakA, Math.abs(out.v[q] - out.v[q - 1]) / DT);
    out.overshoot = Math.max(0, Math.max.apply(null, out.x) - goal);
    return out;
  }

  function colors() {
    var dark = (document.body.getAttribute("data-md-color-scheme") || "slate") === "slate";
    return dark ? { dim: "#8A8A8A", grid: "rgba(255,255,255,0.08)", prof: "#5A68FF", pid: "#AFAFAF", sp: "#FF9100", warn: "#FF5252" }
                : { dim: "#4E4E4E", grid: "rgba(0,0,0,0.08)", prof: "#00078F", pid: "#8A8A8A", sp: "#E65100", warn: "#E53935" };
  }

  function build(root) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.innerHTML =
      '<div class="rb-pid-top"><div class="rb-pid-presets" role="group" aria-label="Examples"></div>' +
      '<div class="rb-prof-legend"><span class="rb-prof-key rb-prof-key--pid">Plain PID jump</span><span class="rb-prof-key rb-prof-key--prof">Motion profile</span><span class="rb-prof-key rb-prof-key--sp">Profile setpoint</span></div></div>' +
      '<p class="rb-pid-note" aria-live="polite"></p>' +
      '<canvas class="rb-pid-canvas rb-prof-canvas" role="img" aria-label="Position, velocity and voltage over time for both methods"></canvas>' +
      '<div class="rb-pid-hint">Drag up or down on the top graph to move the target height.</div>' +
      '<div class="rb-pid-stats" aria-live="polite"></div>' +
      '<div class="rb-pid-sliders"></div>' +
      '<div class="rb-pid-actions"><button type="button" class="rb-pid-run">Run again</button></div>';
    var canvas = root.querySelector("canvas"), ctx = canvas.getContext("2d");
    var note = root.querySelector(".rb-pid-note"), stats = root.querySelector(".rb-pid-stats");
    var cfg = { vmax: 1.0, amax: 3.0 }, goal = 0.9, pid, prof, play = 1, raf = 0;

    var PRESETS = [
      { name: "Gentle", vmax: 1.0, amax: 3.0, note: "The PID jump gets there first, but only by slamming to 12 V with a huge jolt. The profile eases in and out: smooth, predictable, and gentle on the mechanism and the game piece." },
      { name: "Fast", vmax: 2.0, amax: 8.0, note: "Raise the limits and the profile is nearly as quick as the jump, but still smooth, because the elevator can actually do this." },
      { name: "Too fast", vmax: 3.0, amax: 20.0, note: "Asking for more than the motor can give: the voltage hits 12 V and the elevator falls behind its setpoint." }
    ];
    var pr = root.querySelector(".rb-pid-presets");
    PRESETS.forEach(function (p, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "rb-pid-preset"; b.textContent = (i + 1) + ". " + p.name;
      b.addEventListener("click", function () { cfg.vmax = p.vmax; cfg.amax = p.amax; sync(); mark(i); rerun(); });
      pr.appendChild(b);
    });
    function mark(i) { Array.prototype.forEach.call(pr.children, function (b, k) { b.classList.toggle("is-on", k === i); }); note.textContent = i === null ? "Your own limits. Watch the voltage line: if it sits at 12 V, the limits are more than the elevator can do." : PRESETS[i].note; }

    var SL = [
      { key: "vmax", label: "Max velocity", unit: "m/s", min: 0.2, max: 3, step: 0.1, help: "Top speed the profile will ask for" },
      { key: "amax", label: "Max acceleration", unit: "m/s²", min: 0.5, max: 20, step: 0.5, help: "How quickly it speeds up and slows down" }
    ];
    var inputs = {}, sl = root.querySelector(".rb-pid-sliders");
    SL.forEach(function (s) {
      var row = document.createElement("label"); row.className = "rb-pid-slider rb-prof-slider";
      row.innerHTML = '<span class="rb-pid-name">' + s.label + '</span><input type="range" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '"><output></output><span class="rb-pid-help">' + s.help + ' <em>(' + s.unit + ')</em></span>';
      var inp = row.querySelector("input"), out = row.querySelector("output");
      inp.addEventListener("input", function () { cfg[s.key] = parseFloat(inp.value); out.textContent = cfg[s.key].toFixed(1); mark(null); rerun(); });
      inputs[s.key] = { inp: inp, out: out }; sl.appendChild(row);
    });
    function sync() { for (var k in inputs) { inputs[k].inp.value = cfg[k]; inputs[k].out.textContent = cfg[k].toFixed(1); } }

    function rerun(noAnim) {
      pid = simulate("pid", goal, cfg.vmax, cfg.amax);
      prof = simulate("prof", goal, cfg.vmax, cfg.amax);
      var t = function (r) { return r.reach === null ? "never" : r.reach.toFixed(2) + " s"; };
      stats.innerHTML =
        '<span><b>Plain PID</b> there in ' + t(pid) + ' · hardest jolt ' + pid.peakA.toFixed(0) + ' m/s² · at 12 V for ' + (pid.sat * DT).toFixed(2) + ' s · overshoot ' + Math.round(pid.overshoot * 100) + ' cm</span>' +
        '<span><b>Profile</b> there in ' + t(prof) + ' · hardest jolt ' + prof.peakA.toFixed(0) + ' m/s² · at 12 V for ' + (prof.sat * DT).toFixed(2) + ' s · overshoot ' + Math.round(prof.overshoot * 100) + ' cm</span>';
      if (noAnim) { play = 1; draw(); } else animate();
    }
    function animate() {
      cancelAnimationFrame(raf);
      if (reduce) { play = 1; draw(); return; }
      var start = performance.now();
      (function step(now) { play = Math.min(1, (now - start) / 1800); draw(); if (play < 1) raf = requestAnimationFrame(step); })(start);
    }
    root.querySelector(".rb-pid-run").addEventListener("click", animate);

    function panels(w, h) {
      var left = 48, right = 10, top = 8, gap = 22, ph = (h - top - 3 * gap) / 3.2;
      return [
        { y: top, h: ph * 1.4, min: 0, max: TOP, label: "Height", fmt: function (v) { return v.toFixed(1) + " m"; }, step: 0.4 },
        { y: top + ph * 1.4 + gap, h: ph * 0.9, min: -1, max: 3.2, label: "Speed", fmt: function (v) { return v.toFixed(0) + " m/s"; }, step: 1 },
        { y: top + ph * 2.3 + 2 * gap, h: ph * 0.9, min: -12, max: 12, label: "Voltage", fmt: function (v) { return v.toFixed(0) + " V"; }, step: 12 }
      ].map(function (p) { p.x = left; p.w = w - left - right; return p; });
    }

    var dragging = false;
    function setGoal(clientY) {
      var r = canvas.getBoundingClientRect(), P = panels(r.width, r.height)[0];
      var f = 1 - (clientY - r.top - P.y) / P.h;
      goal = Math.round(Math.max(0.1, Math.min(1.1, f * TOP)) * 100) / 100;
    }
    canvas.addEventListener("pointerdown", function (e) { dragging = true; canvas.setPointerCapture(e.pointerId); setGoal(e.clientY); rerun(true); });
    canvas.addEventListener("pointermove", function (e) { if (dragging) { setGoal(e.clientY); rerun(true); } });
    canvas.addEventListener("pointerup", function () { if (dragging) { dragging = false; animate(); } });

    function draw() {
      var r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(r.width * dpr) || canvas.height !== Math.round(r.height * dpr)) { canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
      var c = colors(), P = panels(r.width, r.height), N = pid.x.length, n = Math.max(1, Math.round(play * (N - 1)));
      ctx.font = "11px Roboto, sans-serif";
      P.forEach(function (p, idx) {
        var Y = function (v) { return p.y + p.h * (1 - (v - p.min) / (p.max - p.min)); };
        var X = function (i) { return p.x + p.w * i / (N - 1); };
        ctx.strokeStyle = c.grid; ctx.fillStyle = c.dim; ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.lineWidth = 1;
        for (var g = Math.ceil(p.min / p.step) * p.step; g <= p.max + 1e-9; g += p.step) {
          ctx.beginPath(); ctx.moveTo(p.x, Y(g)); ctx.lineTo(p.x + p.w, Y(g)); ctx.stroke(); ctx.fillText(p.fmt(g), p.x - 5, Y(g));
        }
        ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(p.label, p.x + 4, p.y + 1);
        if (idx === 2) {
          ctx.textAlign = "center"; for (var s = 0; s <= T; s++) ctx.fillText(s + " s", p.x + p.w * s / T, p.y + p.h + 5);
          ctx.strokeStyle = c.warn; ctx.setLineDash([3, 3]);
          [12, -12].forEach(function (lim) { ctx.beginPath(); ctx.moveTo(p.x, Y(lim)); ctx.lineTo(p.x + p.w, Y(lim)); ctx.stroke(); });
          ctx.setLineDash([]);
        }
        function line(arr, col, w, dash) {
          ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
          for (var i = 0; i <= n; i++) { var yy = Y(Math.max(p.min, Math.min(p.max, arr[i]))); if (i) ctx.lineTo(X(i), yy); else ctx.moveTo(X(0), yy); }
          ctx.stroke(); ctx.setLineDash([]);
        }
        if (idx === 0) {
          ctx.strokeStyle = c.sp; ctx.lineWidth = 1; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(p.x, Y(goal)); ctx.lineTo(p.x + p.w, Y(goal)); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = c.sp; ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("Target " + goal.toFixed(2) + " m", p.x + p.w, Y(goal) - 2);
          line(prof.sp, c.sp, 1.5, [2, 3]);
          line(pid.x, c.pid, 2); line(prof.x, c.prof, 2.5);
        } else if (idx === 1) { line(pid.v, c.pid, 2); line(prof.v, c.prof, 2.5); }
        else { line(pid.u, c.pid, 2); line(prof.u, c.prof, 2.5); }
      });
    }
    window.addEventListener("resize", draw);
    new MutationObserver(draw).observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    sync(); mark(0); rerun();
  }
  function init() { document.querySelectorAll("[data-profile]").forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
