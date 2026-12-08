/* The Legacy: Electrical -> Components explorer.
   Turns each <div class="rb-comp" data-box="x0 y0 x1 y1"> into a hotspot on the
   overview picture. Hover (or tap) a part for a pop-out card; click pins it open.
   Without this script, the components simply show as a list. */
(function () {
  function setup() {
    var fig = document.querySelector(".rb-explorer");
    var comps = document.querySelectorAll(".rb-comp[data-box]");
    if (!fig || !comps.length) return;
    var W = +fig.getAttribute("data-w"), H = +fig.getAttribute("data-h");
    var img = fig.querySelector("img");
    if (!img || !W || !H) return;

    document.documentElement.classList.add("rb-explorer-on");
    var stage = document.createElement("div");
    stage.className = "rb-explorer-stage";
    img.parentNode.insertBefore(stage, img);
    stage.appendChild(img);

    var chips = document.createElement("div");
    chips.className = "rb-explorer-chips";
    chips.setAttribute("aria-label", "Components");
    fig.appendChild(chips);

    // Name chips under the picture, grouped by category
    var groups = {};
    function group(cat) {
      if (groups[cat]) return groups[cat];
      var row = document.createElement("div");
      row.className = "rb-chip-group";
      var label = document.createElement("span");
      label.className = "rb-chip-label";
      label.textContent = cat;
      var list = document.createElement("div");
      list.className = "rb-chip-list";
      row.appendChild(label);
      row.appendChild(list);
      chips.appendChild(row);
      return (groups[cat] = list);
    }

    var pop = document.createElement("div");
    pop.className = "rb-pop";
    pop.setAttribute("role", "dialog");
    pop.hidden = true;
    document.body.appendChild(pop);

    var items = [], current = null, pinned = false, closeT = null;
    var hoverable = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    Array.prototype.forEach.call(comps, function (c) {
      var b = c.getAttribute("data-box").split(/\s+/).map(Number);
      var hd = c.querySelector("h4, h3");
      var name = hd ? hd.textContent.replace(/¶$/, "").trim() : c.id;
      var spot = document.createElement("button");
      spot.type = "button";
      spot.className = "rb-spot";
      spot.setAttribute("aria-label", name);
      spot.style.left = (b[0] / W * 100) + "%";
      spot.style.top = (b[1] / H * 100) + "%";
      spot.style.width = ((b[2] - b[0]) / W * 100) + "%";
      spot.style.height = ((b[3] - b[1]) / H * 100) + "%";
      stage.appendChild(spot);

      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "rb-chip";
      chip.textContent = name;
      group(c.getAttribute("data-cat") || "Other").appendChild(chip);

      var it = { comp: c, spot: spot, chip: chip, name: name };
      items.push(it);

      [spot, chip].forEach(function (el) {
        el.addEventListener("click", function (e) {
          e.stopPropagation();
          if (current === it && pinned) { close(); return; }
          open(it, true);
        });
        if (hoverable) {
          el.addEventListener("mouseenter", function () {
            spot.classList.add("is-hot");
            if (!pinned) { clearTimeout(closeT); open(it, false); }
          });
          el.addEventListener("mouseleave", function () {
            if (current !== it) spot.classList.remove("is-hot");
            if (!pinned) closeT = setTimeout(close, 180);
          });
        }
      });
    });

    pop.addEventListener("mouseenter", function () { clearTimeout(closeT); });
    pop.addEventListener("mouseleave", function () { if (!pinned) closeT = setTimeout(close, 180); });
    pop.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { if (current) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && current) { var s = current.spot; close(); s.focus(); }
    });
    window.addEventListener("resize", function () { if (current) place(current); });

    function build(it) {
      var c = it.comp;
      pop.innerHTML = "";
      var head = document.createElement("div");
      head.className = "rb-pop-head";
      var h = document.createElement("div");
      h.className = "rb-pop-title";
      h.textContent = it.name;
      head.appendChild(h);
      var x = document.createElement("button");
      x.type = "button";
      x.className = "rb-pop-close";
      x.setAttribute("aria-label", "Close");
      x.innerHTML = "&times;";
      x.addEventListener("click", function () { var s = it.spot; close(); s.focus(); });
      head.appendChild(x);
      pop.appendChild(head);

      var maker = c.querySelector(".rb-comp-maker");
      if (maker) pop.appendChild(maker.cloneNode(true));

      var imgs = c.querySelectorAll(".rb-comp-imgs img");
      if (imgs.length) {
        var gal = document.createElement("div");
        gal.className = "rb-pop-gallery";
        var main = document.createElement("img");
        main.className = "rb-pop-main";
        main.src = imgs[0].getAttribute("src");
        main.alt = imgs[0].alt;
        gal.appendChild(main);
        if (imgs.length > 1) {
          var row = document.createElement("div");
          row.className = "rb-pop-thumbs";
          Array.prototype.forEach.call(imgs, function (im, i) {
            var t = document.createElement("button");
            t.type = "button";
            t.className = "rb-pop-thumb" + (i === 0 ? " is-on" : "");
            t.setAttribute("aria-label", "Show " + im.alt);
            var ti = document.createElement("img");
            ti.src = im.getAttribute("src");
            ti.alt = "";
            t.appendChild(ti);
            t.addEventListener("click", function () {
              main.src = ti.src; main.alt = im.alt;
              row.querySelectorAll(".rb-pop-thumb").forEach(function (o) { o.classList.remove("is-on"); });
              t.classList.add("is-on");
              pin();
            });
            row.appendChild(t);
          });
          gal.appendChild(row);
        }
        pop.appendChild(gal);
      }

      // Parts with a 3D model get a "View in 3D" button (models.js)
      if (window.RB_MODELS_HAS && window.RB_MODELS_HAS(it.name)) {
        var v3 = document.createElement("button");
        v3.type = "button";
        v3.className = "rb-pop-3d";
        v3.textContent = "View in 3D";
        v3.addEventListener("click", function () { pin(); window.RB_MODELS_OPEN(it.name, v3); });
        pop.appendChild(v3);
      }

      var body = document.createElement("div");
      body.className = "rb-pop-body";
      Array.prototype.forEach.call(c.children, function (el) {
        if (el.tagName === "P" && !el.classList.contains("rb-comp-maker") && !el.classList.contains("rb-comp-links")) {
          body.appendChild(el.cloneNode(true));
        }
      });
      pop.appendChild(body);

      var links = c.querySelector(".rb-comp-links");
      if (links) {
        var l = links.cloneNode(true);
        l.querySelectorAll("a").forEach(function (a) {
          if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; }
        });
        pop.appendChild(l);
      }
      pop.setAttribute("aria-label", it.name);
      // Part names with a 3D model become clickable in the card too (models.js)
      if (window.RB_MODELS_MARK) window.RB_MODELS_MARK(pop);
    }

    function pin() {
      pinned = true;
      pop.classList.add("is-pinned");
    }

    function open(it, pinIt) {
      clearTimeout(closeT);
      if (current !== it) {
        if (current) { current.spot.classList.remove("is-hot", "is-open"); current.chip.classList.remove("is-open"); }
        current = it;
        build(it);
      }
      pinned = !!pinIt;
      pop.classList.toggle("is-pinned", pinned);
      it.spot.classList.add("is-hot", "is-open");
      it.chip.classList.add("is-open");
      pop.hidden = false;
      place(it);
      requestAnimationFrame(function () { pop.classList.add("is-shown"); });
      if (pinIt) pop.querySelector(".rb-pop-close").focus({ preventScroll: true });
    }

    function close() {
      clearTimeout(closeT);
      if (!current) return;
      current.spot.classList.remove("is-hot", "is-open");
      current.chip.classList.remove("is-open");
      current = null;
      pinned = false;
      pop.classList.remove("is-shown", "is-pinned");
      pop.hidden = true;
    }

    function place(it) {
      if (window.innerWidth <= 600) { pop.classList.add("is-sheet"); pop.style.left = pop.style.top = ""; return; }
      pop.classList.remove("is-sheet");
      var r = it.spot.getBoundingClientRect();
      var pw = pop.offsetWidth, ph = pop.offsetHeight, gap = 12, vw = document.documentElement.clientWidth;
      var left = r.right + gap;
      if (left + pw > vw - 8) left = r.left - gap - pw;
      if (left < 8) left = Math.max(8, Math.min(vw - pw - 8, r.left + r.width / 2 - pw / 2));
      var top = r.top + r.height / 2 - ph / 2;
      top = Math.max(8, Math.min(window.innerHeight - ph - 8, top));
      pop.style.left = (left + window.scrollX) + "px";
      pop.style.top = (top + window.scrollY) + "px";
    }

    // Let people know the parts are interactive: one soft flash when the picture first comes into view
    if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) {
          io.disconnect();
          stage.classList.add("is-hinting");
          setTimeout(function () { stage.classList.remove("is-hinting"); }, 1800);
        }
      }, { threshold: 0.4 });
      io.observe(stage);
    }

    // A link to #comp-... (for example from search) opens that component's card
    function fromHash() {
      var id = decodeURIComponent(location.hash.slice(1));
      var it = items.filter(function (i) { return i.comp.id === id; })[0];
      if (!it) return;
      stage.scrollIntoView({ block: "center" });
      setTimeout(function () { open(it, true); }, 350);
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
