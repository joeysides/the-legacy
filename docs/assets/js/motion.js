/* Roboteers motion: reveal content as it scrolls into view. */
(function () {
  window.rbMotionReady = true;

  var selectors = [
    ".md-typeset .grid.cards > ul > li",
    ".md-typeset h2",
    ".md-typeset .md-typeset__scrollwrap",
    ".md-typeset .admonition",
    ".md-typeset details",
    ".md-typeset .tabbed-set",
    ".md-typeset .highlight",
    ".md-typeset .rb-logos a",
    ".md-typeset .rep-flow span",
    ".md-typeset .rb-timeline",
    ".md-typeset .rb-step"
  ];

  function spotlight() {
    document.querySelectorAll(".md-typeset .grid.cards > ul > li").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  function progressBar() {
    var bar = document.createElement("div");
    bar.className = "rb-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.display = max > 80 ? "block" : "none";
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }


  /* Grid with traveling nodes: draws the drifting grid on a canvas, plus a few
     colored nodes that move along the grid lines, turn at random crossings and
     leave a fading light trail. Pauses when off screen or the tab is hidden. */
  function gridFx(host, count) {
    var canvas = document.createElement("canvas");
    canvas.className = "rb-gridfx";
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);
    host.classList.add("rb-has-gridfx");
    var ctx = canvas.getContext("2d");
    var CELL = 24, DRIFT = 48 / 30000;      // matches the CSS grid: 24px cells, 48px per 30s
    var W = 0, H = 0, dpr = 1, nodes = [], visible = true, last = 0, start = 0;
    var dark = function () { return document.body.getAttribute("data-md-color-scheme") !== "default"; };
    var colorsDark = ["#5a68ff", "#8a94ff", "#4d5bff", "#b8beff"];
    var colorsLight = ["#00078f", "#4d5bff", "#2a35d6"];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    function spawn(n) {
      var cols = Math.max(2, Math.floor(W / CELL)), rows = Math.max(2, Math.floor(H / CELL));
      // Start near the middle, where the grid is most visible through its fade
      n.gx = Math.round(cols * (0.25 + Math.random() * 0.5));
      n.gy = Math.round(rows * (0.2 + Math.random() * 0.6));
      n.x = n.gx * CELL; n.y = n.gy * CELL;
      n.dir = DIRS[Math.floor(Math.random() * 4)];
      n.speed = 28 + Math.random() * 34;    // px per second
      n.trail = [];
      n.age = 0; n.life = 4000 + Math.random() * 5000;
      var pal = dark() ? colorsDark : colorsLight;
      n.color = pal[Math.floor(Math.random() * pal.length)];
      return n;
    }
    function step(n, dt) {
      var dist = n.speed * dt / 1000;
      while (dist > 0) {
        var tx = (n.gx + n.dir[0]) * CELL, ty = (n.gy + n.dir[1]) * CELL;
        var remain = Math.abs(tx - n.x) + Math.abs(ty - n.y);
        if (dist < remain) { n.x += n.dir[0] * dist; n.y += n.dir[1] * dist; dist = 0; }
        else {
          n.x = tx; n.y = ty; n.gx += n.dir[0]; n.gy += n.dir[1]; dist -= remain;
          n.trail.push({ x: n.x, y: n.y, t: n.age });   // corner points keep turns crisp
          if (Math.random() < 0.3) {           // turn left or right at this crossing
            n.dir = n.dir[0] ? [0, Math.random() < 0.5 ? 1 : -1] : [Math.random() < 0.5 ? 1 : -1, 0];
          }
        }
      }
    }
    function draw(now) {
      if (!visible) { last = 0; return; }
      requestAnimationFrame(draw);
      if (!start) start = now;
      var dt = last ? Math.min(now - last, 50) : 16; last = now;
      var off = ((now - start) * DRIFT) % CELL;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Grid lines
      ctx.fillStyle = dark() ? "rgba(138,138,138,0.10)" : "rgba(0,0,0,0.07)";
      for (var x = off - CELL; x < W; x += CELL) ctx.fillRect(Math.round(x), 0, 1, H);
      for (var y = off - CELL; y < H; y += CELL) ctx.fillRect(0, Math.round(y), W, 1);

      ctx.save();
      ctx.translate(off + 0.5, off + 0.5);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      nodes.forEach(function (n) {
        n.age += dt;
        if (n.age > n.life + 1500) spawn(n);
        step(n, dt);
        n.trail.push({ x: n.x, y: n.y, t: n.age });
        // Keep about 1.2s of trail
        while (n.trail.length > 2 && n.age - n.trail[1].t > 1500) n.trail.shift();
        var fadeIn = Math.min(n.age / 600, 1);
        var fadeOut = n.age > n.life ? Math.max(1 - (n.age - n.life) / 1500, 0) : 1;
        var a = fadeIn * fadeOut;
        // Trail: older segments are fainter and thinner
        ctx.strokeStyle = n.color;
        for (var i = 1; i < n.trail.length; i++) {
          var p = n.trail[i - 1], q = n.trail[i];
          var k = i / n.trail.length;
          ctx.globalAlpha = a * k * k;
          ctx.lineWidth = 0.8 + k * 1.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
        // Node head with a soft glow
        ctx.globalAlpha = a;
        ctx.shadowColor = n.color; ctx.shadowBlur = 16;
        ctx.fillStyle = n.color;
        ctx.beginPath(); ctx.arc(n.x, n.y, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    resize();
    for (var i = 0; i < count; i++) {
      var n = spawn({});
      n.age = Math.random() * n.life * 0.6;   // stagger so they don't all fade together
      nodes.push(n);
    }
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);
    function setVisible(v) {
      var was = visible; visible = v && !document.hidden;
      if (visible && !was) requestAnimationFrame(draw);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { setVisible(e[0].isIntersecting); }).observe(host);
    }
    document.addEventListener("visibilitychange", function () { setVisible(!document.hidden); });
    requestAnimationFrame(draw);
  }

  function setup() {
    spotlight();
    progressBar();
    var items = document.querySelectorAll(selectors.join(","));

    items.forEach(function (el) {
      el.classList.add("rb-reveal");
      // Stagger siblings in the same group (cards, logo tiles, REP chips)
      if (el.matches(".grid.cards > ul > li, .rb-logos a, .rep-flow span, .rb-step")) {
        var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.setProperty("--rb-i", Math.min(idx, 8));
      }
    });

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && window.HTMLCanvasElement) {
      document.querySelectorAll(".md-typeset .rb-hero").forEach(function (h) { gridFx(h, 7); });
      document.querySelectorAll(".md-typeset h1.rb-grid-title").forEach(function (h) { gridFx(h, 4); });
    }
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("rb-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("rb-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px", threshold: 0 });

    items.forEach(function (el) { io.observe(el); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
