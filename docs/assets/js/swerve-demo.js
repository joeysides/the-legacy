/* The Legacy: swerve drive kinematics demo (Software → Swerve Drive).
   Markup: <div class="rb-pid rb-swerve" data-swerve></div>
   Drive a top-down swerve robot with a real controller (Gamepad API), the on-screen sticks or
   the keyboard. Shows what SwerveDriveKinematics.toSwerveModuleStates gives each module, with
   field-relative or robot-relative driving, desaturating and module angle optimization.
   Coordinates follow WPILib: +x is forward, +y is left, angles counterclockwise-positive. */
(function () {
  var FIELD_X = 5, FIELD_Y = 8;          // meters shown (x runs up the screen, away from the driver)
  var HALF = 0.3;                        // module offset from center, meters (a 0.6 m square)
  var MAX_SPEED = 4.5, MAX_OMEGA = 2 * Math.PI * 0.75, STEER_RATE = 12; // m/s, rad/s, rad/s
  var MODS = [{ n: "FL", x: HALF, y: HALF }, { n: "FR", x: HALF, y: -HALF }, { n: "BL", x: -HALF, y: HALF }, { n: "BR", x: -HALF, y: -HALF }];

  function wrap(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }
  function deadband(x) { return Math.abs(x) < 0.08 ? 0 : Math.sign(x) * (Math.abs(x) - 0.08) / 0.92; }

  function colors() {
    var dark = (document.body.getAttribute("data-md-color-scheme") || "slate") === "slate";
    return dark ? { field: "#15161b", line: "rgba(255,255,255,0.12)", fg: "#e6e6e6", dim: "#8A8A8A", robot: "#00078F", edge: "#4D5BFF", wheel: "#e6e6e6", arrow: "#FF9100", rev: "#FF5252", pad: "#1d1e24", knob: "#5A68FF" }
                : { field: "#eef0f6", line: "rgba(0,0,0,0.12)", fg: "#1f1f1f", dim: "#4E4E4E", robot: "#00078F", edge: "#00078F", wheel: "#ffffff", arrow: "#E65100", rev: "#E53935", pad: "#e2e5ee", knob: "#00078F" };
  }

  function build(root) {
    root.innerHTML =
      '<div class="rb-pid-top"><div class="rb-pid-presets" role="group" aria-label="Driving mode">' +
        '<button type="button" class="rb-pid-preset is-on" data-mode="field">Field-relative</button>' +
        '<button type="button" class="rb-pid-preset" data-mode="robot">Robot-relative</button></div>' +
        '<div class="rb-input-status" aria-live="polite"></div></div>' +
      '<p class="rb-pid-note" aria-live="polite"></p>' +
      '<canvas class="rb-swerve-field" tabindex="0" aria-label="Top-down field with a swerve robot. Use W A S D to drive and Q E to turn"></canvas>' +
      '<div class="rb-swerve-sticks"><canvas class="rb-swerve-stick" data-stick="left" aria-label="Left stick: drive"></canvas>' +
        '<div class="rb-swerve-table" aria-live="off"></div>' +
        '<canvas class="rb-swerve-stick" data-stick="right" aria-label="Right stick: turn"></canvas></div>' +
      '<div class="rb-pid-hint">Left stick drives, right stick turns. Drag the on-screen sticks, use a controller, or click the field and use W A S D to drive and Q / E to turn.</div>' +
      '<div class="rb-pid-actions"><button type="button" class="rb-pid-run">Reset robot</button></div>';
    var field = root.querySelector(".rb-swerve-field"), table = root.querySelector(".rb-swerve-table");
    var status = root.querySelector(".rb-input-status"), note = root.querySelector(".rb-pid-note");
    var sticks = { left: { x: 0, y: 0, el: root.querySelector('[data-stick="left"]'), drag: false }, right: { x: 0, y: 0, el: root.querySelector('[data-stick="right"]'), drag: false } };
    var mode = "field", padIndex = null, keys = {}, last = performance.now(), visible = true;
    var robot, states;
    function reset() {
      robot = { x: 1.6, y: 0, h: 0 };
      states = MODS.map(function () { return { angle: 0, speed: 0, flipped: false }; });
    }
    reset();
    root.querySelector(".rb-pid-run").addEventListener("click", reset);

    var NOTES = {
      field: "Field-relative: push the stick up and the robot always moves away from you (up the screen), whichever way it's facing. The gyro makes this possible. Most drivers prefer it.",
      robot: "Robot-relative: push the stick up and the robot moves the way its front faces (the arrow). Turn it sideways and \"up\" now moves it sideways on the field."
    };
    root.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        mode = b.getAttribute("data-mode");
        root.querySelectorAll("[data-mode]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        note.textContent = NOTES[mode];
      });
    });
    note.textContent = NOTES[mode];

    function setStatus() {
      status.innerHTML = padIndex !== null ? '<span class="rb-input-dot is-on"></span> Controller connected' : '<span class="rb-input-dot"></span> No controller: use the on-screen sticks or keys';
    }
    window.addEventListener("gamepadconnected", function (e) { padIndex = e.gamepad.index; setStatus(); });
    window.addEventListener("gamepaddisconnected", function () { padIndex = null; setStatus(); });
    setStatus();

    Object.keys(sticks).forEach(function (k) {
      var s = sticks[k], el = s.el;
      function upd(e) {
        var r = el.getBoundingClientRect(), rad = Math.min(r.width, r.height) * 0.36;
        var dx = (e.clientX - (r.left + r.width / 2)) / rad, dy = (e.clientY - (r.top + r.height / 2)) / rad, m = Math.hypot(dx, dy);
        if (m > 1) { dx /= m; dy /= m; }
        s.x = dx; s.y = dy;
      }
      el.addEventListener("pointerdown", function (e) { s.drag = true; el.setPointerCapture(e.pointerId); upd(e); });
      el.addEventListener("pointermove", function (e) { if (s.drag) upd(e); });
      el.addEventListener("pointerup", function () { s.drag = false; s.x = 0; s.y = 0; });
    });
    field.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); if ("wasdqe".indexOf(k) >= 0 && k.length === 1) { keys[k] = true; e.preventDefault(); } });
    field.addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
    field.addEventListener("blur", function () { keys = {}; });

    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(root);

    function readInputs() {
      // Controller-style values: leftY/rightX are negative when pushed up/left, like getLeftY()
      var lx = sticks.left.x, ly = sticks.left.y, rx = sticks.right.x;
      var pads = navigator.getGamepads ? navigator.getGamepads() : [];
      if (padIndex === null) for (var i = 0; i < pads.length; i++) if (pads[i]) { padIndex = pads[i].index; setStatus(); break; }
      var pad = padIndex !== null ? pads[padIndex] : null;
      if (pad && pad.axes && pad.axes.length >= 4) { lx = pad.axes[0]; ly = pad.axes[1]; rx = pad.axes[2]; }
      if (keys.w) ly = -1; if (keys.s) ly = 1; if (keys.a) lx = -1; if (keys.d) lx = 1; if (keys.q) rx = -1; if (keys.e) rx = 1;
      // The usual drive mapping: forward = -leftY, left = -leftX, counterclockwise = -rightX
      return { vx: -deadband(ly) * MAX_SPEED, vy: -deadband(lx) * MAX_SPEED, omega: -deadband(rx) * MAX_OMEGA, sticks: { lx: lx, ly: ly, rx: rx } };
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var inp = readInputs();
      // 1. Field-relative: rotate the driver's request into the robot's frame using the gyro heading
      //    (ChassisSpeeds.fromFieldRelativeSpeeds does this)
      var vx = inp.vx, vy = inp.vy;
      if (mode === "field") { var c = Math.cos(-robot.h), s = Math.sin(-robot.h); var rx = vx * c - vy * s, ry = vx * s + vy * c; vx = rx; vy = ry; }
      // 2. Inverse kinematics: each module's velocity = robot velocity + rotation × module position
      var desired = MODS.map(function (m) { var mx = vx - inp.omega * m.y, my = vy + inp.omega * m.x; return { speed: Math.hypot(mx, my), angle: Math.atan2(my, mx) }; });
      // 3. Desaturate: if any wheel would exceed max speed, scale them all down together
      var top = Math.max.apply(null, desired.map(function (d) { return d.speed; })), scale = top > MAX_SPEED ? MAX_SPEED / top : 1;
      var moving = top > 0.05;
      desired.forEach(function (d, i) {
        d.speed *= scale;
        var st = states[i];
        if (!moving) { st.speed = 0; return; }      // hold the wheel angle when stopped
        // 4. Optimize: if the wheel would turn more than 90°, point it the other way and spin backward
        var delta = wrap(d.angle - st.angle), target = d.angle, spd = d.speed;
        st.flipped = Math.abs(delta) > Math.PI / 2;
        if (st.flipped) { target = wrap(d.angle + Math.PI); spd = -spd; }
        // Steer toward the target at a real module's turning speed
        var turn = wrap(target - st.angle), step = STEER_RATE * dt;
        st.angle = wrap(st.angle + Math.max(-step, Math.min(step, turn)));
        // Cosine compensation: slow a wheel that isn't pointing the right way yet
        st.speed = spd * Math.max(0, Math.cos(wrap(target - st.angle)));
      });
      // Forward kinematics (average of the wheels) moves the robot on the field
      var fx = 0, fy = 0, w = 0;
      states.forEach(function (st, i) { var m = MODS[i], ux = Math.cos(st.angle) * st.speed, uy = Math.sin(st.angle) * st.speed; fx += ux; fy += uy; w += (-m.y * ux + m.x * uy) / (HALF * HALF * 2); });
      fx /= 4; fy /= 4; w /= 4;
      var ch = Math.cos(robot.h), sh = Math.sin(robot.h);
      robot.x += (fx * ch - fy * sh) * dt; robot.y += (fx * sh + fy * ch) * dt; robot.h = wrap(robot.h + w * dt);
      var mX = HALF * 2;
      robot.x = Math.max(mX, Math.min(FIELD_X - mX, robot.x)); robot.y = Math.max(-FIELD_Y / 2 + mX, Math.min(FIELD_Y / 2 - mX, robot.y));
      if (visible) draw(inp);
      if (root.isConnected) requestAnimationFrame(frame);
    }

    function size(cv) {
      var r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, g = cv.getContext("2d");
      if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, r.width, r.height); g.font = "11px Roboto, sans-serif";
      return { g: g, w: r.width, h: r.height };
    }

    function draw(inp) {
      var c = colors(), F = size(field), g = F.g;
      // Field: +x up the screen (away from the driver at the bottom), +y to the left
      var sc = Math.min((F.h - 30) / FIELD_X, (F.w - 20) / FIELD_Y), ox = F.w / 2, oy = F.h - 22;
      var P = function (x, y) { return [ox - y * sc, oy - x * sc]; };
      g.fillStyle = c.field; var a = P(FIELD_X, FIELD_Y / 2); g.fillRect(a[0], a[1], FIELD_Y * sc, FIELD_X * sc);
      g.strokeStyle = c.line; g.lineWidth = 1;
      for (var gx = 0; gx <= FIELD_X; gx++) { var p1 = P(gx, FIELD_Y / 2), p2 = P(gx, -FIELD_Y / 2); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); }
      for (var gy = -4; gy <= 4; gy++) { var q1 = P(0, gy), q2 = P(FIELD_X, gy); g.beginPath(); g.moveTo(q1[0], q1[1]); g.lineTo(q2[0], q2[1]); g.stroke(); }
      g.fillStyle = c.dim; g.textAlign = "center"; g.textBaseline = "top"; g.fillText("You (driver station)", ox, oy + 5);
      // Robot
      var rp = P(robot.x, robot.y);
      g.save(); g.translate(rp[0], rp[1]); g.rotate(-robot.h);   // screen rotation for a CCW-positive heading
      var half = HALF * sc * 1.25;
      g.fillStyle = c.robot; g.strokeStyle = c.edge; g.lineWidth = 2;
      g.beginPath(); if (g.roundRect) g.roundRect(-half, -half, half * 2, half * 2, 6); else g.rect(-half, -half, half * 2, half * 2); g.fill(); g.stroke();
      g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, -half + 4); g.lineTo(-7, -half + 15); g.lineTo(7, -half + 15); g.closePath(); g.fill();  // front arrow
      MODS.forEach(function (m, i) {
        var st = states[i], mx = -m.y * sc, my = -m.x * sc;  // robot frame to screen (front is up)
        g.save(); g.translate(mx, my); g.rotate(-st.angle);
        g.fillStyle = c.wheel; g.fillRect(-4, -9, 8, 18);
        var len = Math.abs(st.speed) / MAX_SPEED * 34, dir = st.speed >= 0 ? -1 : 1;
        if (len > 1) {
          g.strokeStyle = st.flipped ? c.rev : c.arrow; g.fillStyle = g.strokeStyle; g.lineWidth = 3;
          g.beginPath(); g.moveTo(0, 0); g.lineTo(0, dir * len); g.stroke();
          g.beginPath(); g.moveTo(0, dir * (len + 6)); g.lineTo(-5, dir * len); g.lineTo(5, dir * len); g.closePath(); g.fill();
        }
        g.restore();
      });
      g.restore();

      // Module table
      var html = '<table class="rb-sw-table"><thead><tr><th>Module</th><th>Angle</th><th>Speed</th></tr></thead><tbody>';
      states.forEach(function (st, i) {
        html += '<tr><td>' + MODS[i].n + '</td><td>' + Math.round(st.angle * 180 / Math.PI) + '°</td><td' + (st.flipped && Math.abs(st.speed) > 0.05 ? ' class="is-rev"' : '') + '>' + st.speed.toFixed(1) + ' m/s</td></tr>';
      });
      html += '</tbody></table><div class="rb-swerve-heading">Gyro heading ' + Math.round(robot.h * 180 / Math.PI) + '°</div>';
      table.innerHTML = html;

      // Sticks
      [["left", inp.sticks.lx, inp.sticks.ly, "Drive"], ["right", inp.sticks.rx, 0, "Turn"]].forEach(function (d) {
        var S = size(sticks[d[0]].el), sg = S.g, cx = S.w / 2, cy = S.h / 2 - 6, rad = Math.min(S.w, S.h) * 0.36;
        sg.fillStyle = c.pad; sg.beginPath(); sg.arc(cx, cy, rad + 8, 0, Math.PI * 2); sg.fill();
        sg.fillStyle = c.knob; sg.beginPath(); sg.arc(cx + d[1] * rad, cy + d[2] * rad, 12, 0, Math.PI * 2); sg.fill();
        sg.fillStyle = c.dim; sg.textAlign = "center"; sg.textBaseline = "top"; sg.fillText(d[3], cx, cy + rad + 10);
      });
    }
    requestAnimationFrame(frame);
  }
  function init() { document.querySelectorAll("[data-swerve]").forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
