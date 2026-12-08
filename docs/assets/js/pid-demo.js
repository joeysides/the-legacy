/* The Legacy: interactive elevator PID + gravity feedforward demo (Software → PID Control).
   Markup: <div class="rb-pid" data-pid></div>. Everything runs in the page (works offline).
   The model is a simple, made-up elevator: a 12 V motor lifts a carriage against gravity,
   with friction and back-EMF slowing it down. The controller runs every 20 ms, like robot code. */
(function () {
  var TOP = 1.2;          // travel, meters
  var AMAX = 20;          // acceleration at 12 V with a full battery, m/s^2
  var DAMP = 2;           // back-EMF/friction, 1/s
  var GRAV = 3;           // what gravity takes away, m/s^2 (so kG = 1.8 V holds it)
  var DT = 0.02, T = 4;   // 50 Hz loop, 4 seconds shown

  var PRESETS = [
    { name: "P only", g: [10, 0, 0, 0], note: "Gravity pulls it down, so P alone stops short of the target." },
    { name: "Too much P", g: [40, 0, 0, 0], note: "More P gets closer, but it overshoots and bounces, and still sags." },
    { name: "Add D", g: [40, 0, 6, 0], note: "D brakes as it gets close: the bouncing is gone, but the sag remains." },
    { name: "Add kG", g: [40, 0, 6, 1.8], note: "Feedforward holds the weight up, so PID only fixes small errors. Tuned!" },
    { name: "I instead of kG", g: [10, 8, 0, 0], note: "I slowly pushes out the leftover error, but overshoots on the way." },
    { name: "Integral windup", g: [10, 40, 0, 0], note: "Too much I keeps pushing after it arrives: big, slow swings." }
  ];

  function simulate(k, sp, battery) {
    var x = 0, v = 0, I = 0, last = sp, xs = [], us = [], t = 0, amax = AMAX * battery;
    for (var n = 0; n < T / DT; n++) {
      var e = sp - x;
      I += e * DT;
      var d = n ? (e - last) / DT : 0;
      last = e;
      var u = k.p * e + k.i * I + k.d * d + k.g;
      u = Math.max(-12, Math.min(12, u));
      for (var s = 0; s < 10; s++) {
        var h = DT / 10, a = (u / 12) * amax - DAMP * v - GRAV;
        v += a * h; x += v * h;
        if (x <= 0) { x = 0; if (v < 0) v = 0; }
        if (x >= TOP) { x = TOP; if (v > 0) v = 0; }
      }
      xs.push(x); us.push(u); t += DT;
    }
    var peak = Math.max.apply(null, xs), settle = null;
    for (var j = 0; j < xs.length; j++) {
      var ok = true;
      for (var m = j; m < xs.length; m++) if (Math.abs(xs[m] - sp) > 0.02) { ok = false; break; }
      if (ok) { settle = (j + 1) * DT; break; }
    }
    return { xs: xs, us: us, sp: sp, overshoot: Math.max(0, peak - sp), settle: settle, final: sp - xs[xs.length - 1] };
  }

  function build(root) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.innerHTML =
      '<div class="rb-pid-top">' +
        '<div class="rb-pid-presets" role="group" aria-label="Examples"></div>' +
        '<label class="rb-pid-batt"><input type="checkbox"> Drained battery</label>' +
      '</div>' +
      '<p class="rb-pid-note" aria-live="polite"></p>' +
      '<canvas class="rb-pid-canvas" role="img" aria-label="Elevator height over time"></canvas>' +
      '<div class="rb-pid-hint">Drag up or down on the picture to move the target height.</div>' +
      '<div class="rb-pid-stats" aria-live="polite"></div>' +
      '<div class="rb-pid-sliders"></div>' +
      '<div class="rb-pid-actions"><button type="button" class="rb-pid-run">Run again</button></div>';
    var canvas = root.querySelector("canvas"), ctx = canvas.getContext("2d");
    var note = root.querySelector(".rb-pid-note"), stats = root.querySelector(".rb-pid-stats");
    var batt = root.querySelector(".rb-pid-batt input");

    var k = { p: 10, i: 0, d: 0, g: 0 }, sp = 0.8, run = null, ghost = null, play = 1, raf = 0;
    var SL = [
      { key: "p", label: "kP", unit: "V per meter", max: 100, step: 1, help: "Pushes harder the farther it is from the target" },
      { key: "i", label: "kI", unit: "V per meter·second", max: 60, step: 1, help: "Builds up while error remains" },
      { key: "d", label: "kD", unit: "V per meter/second", max: 12, step: 0.1, help: "Brakes as it closes in" },
      { key: "g", label: "kG", unit: "volts", max: 4, step: 0.1, help: "Feedforward: holds the weight up against gravity" }
    ];
    var inputs = {};
    var sl = root.querySelector(".rb-pid-sliders");
    SL.forEach(function (s) {
      var row = document.createElement("label");
      row.className = "rb-pid-slider";
      row.innerHTML = '<span class="rb-pid-name">' + s.label + '</span>' +
        '<input type="range" min="0" max="' + s.max + '" step="' + s.step + '">' +
        '<output></output><span class="rb-pid-help">' + s.help + ' <em>(' + s.unit + ')</em></span>';
      var inp = row.querySelector("input"), out = row.querySelector("output");
      inp.addEventListener("input", function () {
        k[s.key] = parseFloat(inp.value); out.textContent = fmt(k[s.key], s.step);
        setPreset(null); rerun();
      });
      inputs[s.key] = { inp: inp, out: out, step: s.step };
      sl.appendChild(row);
    });
    function fmt(v, step) { return step < 1 ? v.toFixed(1) : String(Math.round(v)); }
    function syncSliders() {
      for (var key in inputs) { inputs[key].inp.value = k[key]; inputs[key].out.textContent = fmt(k[key], inputs[key].step); }
    }

    var pr = root.querySelector(".rb-pid-presets");
    PRESETS.forEach(function (p, idx) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "rb-pid-preset"; b.textContent = (idx + 1) + ". " + p.name;
      b.addEventListener("click", function () {
        k = { p: p.g[0], i: p.g[1], d: p.g[2], g: p.g[3] };
        syncSliders(); setPreset(idx); rerun();
      });
      pr.appendChild(b);
    });
    function setPreset(idx) {
      Array.prototype.forEach.call(pr.children, function (b, i) { b.classList.toggle("is-on", i === idx); });
      note.textContent = idx === null ? "Your own settings. Try a numbered example to compare." : PRESETS[idx].note;
    }

    // updateGhost: keep the previous run as a faint line to compare against
    function rerun(updateGhost) {
      if (updateGhost !== false) ghost = run;
      run = simulate(k, sp, batt.checked ? 0.8 : 1);
      var st = run.settle === null ? "<b>Settles</b> never" : "<b>Settles in</b> " + run.settle.toFixed(2) + " s";
      stats.innerHTML =
        '<span><b>Overshoot</b> ' + Math.round(run.overshoot * 100) + ' cm</span>' +
        '<span>' + st + '</span>' +
        '<span><b>Final error</b> ' + Math.round(run.final * 100) + ' cm</span>';
      animate();
    }
    batt.addEventListener("change", function () { rerun(); });
    root.querySelector(".rb-pid-run").addEventListener("click", function () { animate(); });

    function animate() {
      cancelAnimationFrame(raf);
      if (reduce) { play = 1; draw(); return; }
      var start = performance.now(), dur = 2000;
      (function step(now) {
        play = Math.min(1, (now - start) / dur);
        draw();
        if (play < 1) raf = requestAnimationFrame(step);
      })(start);
    }

    // Drag to move the target
    var dragging = false;
    function setFromY(clientY) {
      var r = canvas.getBoundingClientRect(), L = layout(r.width, r.height);
      var y = (clientY - r.top - L.top) / L.h;
      sp = Math.round(Math.max(0.1, Math.min(1.1, (1 - y) * TOP)) * 100) / 100;
    }
    canvas.addEventListener("pointerdown", function (e) { dragging = true; canvas.setPointerCapture(e.pointerId); ghost = run; setFromY(e.clientY); run = simulate(k, sp, batt.checked ? 0.8 : 1); play = 1; draw(); });
    canvas.addEventListener("pointermove", function (e) { if (dragging) { setFromY(e.clientY); run = simulate(k, sp, batt.checked ? 0.8 : 1); play = 1; draw(); } });
    canvas.addEventListener("pointerup", function () { if (dragging) { dragging = false; rerun(false); } });

    function layout(w, h) {
      return { top: 14, h: h - 40, elevX: 12, elevW: Math.min(78, w * 0.18), chartX: Math.min(78, w * 0.18) + 64, chartW: w - (Math.min(78, w * 0.18) + 64) - 12 };
    }
    function colors() {
      var dark = (document.body.getAttribute("data-md-color-scheme") || "slate") === "slate";
      return dark ? { fg: "#e6e6e6", dim: "#8A8A8A", grid: "rgba(255,255,255,0.08)", line: "#5A68FF", ghost: "rgba(175,175,175,0.35)", sp: "#FF9100", rail: "#4E4E4E", car: "#4D5BFF" }
                  : { fg: "#1f1f1f", dim: "#4E4E4E", grid: "rgba(0,0,0,0.08)", line: "#00078F", ghost: "rgba(78,78,78,0.3)", sp: "#E65100", rail: "#AFAFAF", car: "#00078F" };
    }

    function draw() {
      var r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(r.width * dpr) || canvas.height !== Math.round(r.height * dpr)) {
        canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);
      var c = colors(), L = layout(r.width, r.height);
      var Y = function (x) { return L.top + L.h * (1 - x / TOP); };
      var X = function (i) { return L.chartX + L.chartW * (i / (T / DT)); };
      ctx.font = "11px Roboto, sans-serif";

      // chart grid and axes
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.fillStyle = c.dim; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var g = 0; g <= TOP + 1e-9; g += 0.2) {
        ctx.beginPath(); ctx.moveTo(L.chartX, Y(g)); ctx.lineTo(L.chartX + L.chartW, Y(g)); ctx.stroke();
        ctx.fillText(g.toFixed(1) + " m", L.chartX - 6, Y(g));
      }
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (var s = 0; s <= T; s++) {
        var xx = L.chartX + L.chartW * (s / T);
        ctx.beginPath(); ctx.moveTo(xx, L.top); ctx.lineTo(xx, L.top + L.h); ctx.stroke();
        ctx.fillText(s + " s", xx, L.top + L.h + 6);
      }

      // target line
      ctx.strokeStyle = c.sp; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(L.elevX, Y(sp)); ctx.lineTo(L.elevX + L.elevW + 4, Y(sp));
      ctx.moveTo(L.chartX, Y(sp)); ctx.lineTo(L.chartX + L.chartW, Y(sp)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = c.sp; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
      ctx.fillText("Target " + sp.toFixed(2) + " m", L.chartX + L.chartW, Y(sp) - 3);

      function trace(xs, color, width, upto) {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = "round"; ctx.beginPath();
        for (var i = 0; i <= upto; i++) { if (i) ctx.lineTo(X(i), Y(xs[i])); else ctx.moveTo(X(0), Y(xs[0])); }
        ctx.stroke();
      }
      if (ghost) trace(ghost.xs, c.ghost, 2, ghost.xs.length - 1);
      var n = Math.max(1, Math.round(play * (run.xs.length - 1)));
      trace(run.xs, c.line, 2.5, n);

      // elevator picture
      var ex = L.elevX, ew = L.elevW;
      ctx.fillStyle = c.rail;
      ctx.fillRect(ex + 6, L.top - 4, 5, L.h + 12);
      ctx.fillRect(ex + ew - 11, L.top - 4, 5, L.h + 12);
      var hNow = run.xs[n], cy = Y(hNow), ch = 22;
      ctx.fillStyle = c.car;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(ex + 2, cy - ch, ew - 4, ch, 4); else ctx.rect(ex + 2, cy - ch, ew - 4, ch);
      ctx.fill();
      // motor voltage on the carriage
      var u = run.us[n];
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold 10px Roboto, sans-serif";
      ctx.fillText((u >= 0 ? "+" : "") + u.toFixed(1) + " V", ex + ew / 2, cy - ch / 2);
      ctx.fillStyle = c.dim; ctx.font = "11px Roboto, sans-serif"; ctx.textBaseline = "top";
      ctx.fillText("Elevator", ex + ew / 2, L.top + L.h + 6);
    }

    window.addEventListener("resize", function () { draw(); });
    new MutationObserver(function () { draw(); }).observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });

    syncSliders(); setPreset(0); rerun(false);
  }

  function init() { document.querySelectorAll("[data-pid]").forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
