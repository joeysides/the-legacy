/* The Legacy: 3D part viewer.
   Every part listed under extra.models in mkdocs.yml becomes clickable wherever
   its name appears in page text (not in links, code, buttons or the search box).
   Clicking it opens a pop-up with the part's 3D model (Google's model-viewer,
   stored in assets/js/vendor so nothing loads from outside the site).
   To add a part: put its .glb file in docs/assets/models/ and add it to
   extra.models. Turned off in the offline copy (browsers block 3D files there). */
(function () {
  var models = window.RB_MODELS || [];
  if (!models.length || location.protocol === "file:") return;

  // The rule: part names become 3D links only in reading text (paragraphs, lists,
  // tables, callout boxes and the Components cards). Never in titles or headings,
  // and never inside anything that already does something when clicked or tapped.
  var SKIP = [
    // already clickable
    "a", "button", "summary", "label", "[role=button]", "[onclick]", ".md-button",
    ".grid.cards", ".rb-legacy-link", ".rb-chip", ".rb-explorer-chips", ".rb-explorer",
    ".tabbed-labels", ".rb-tracker", ".rb-trap",
    // titles and headings
    "h1", "h2", "h3", "h4", "h5", "h6", ".admonition-title", "caption", ".rb-pop-title",
    // not reading text
    "code", "pre", "kbd", "script", "style", "input", "textarea", "select", "svg", "abbr",
    ".rb-model-ref", ".md-search", ".md-nav", ".md-header", ".md-footer", ".headerlink", ".rb-comp-links",
    ".rb-comp-maker"   // Components cards have a "View in 3D" button instead
  ].join(", ");

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // Each model has a name (its title and its Components card name) and "match":
  // the words that become 3D links in page text (default: the name; [] = button only)
  var byName = {}, terms = [];
  function key(t) { return t.toLowerCase().replace(/\s+/g, " ").trim(); }
  models.forEach(function (m) {
    byName[key(m.name)] = m;
    (m.match || [m.name]).forEach(function (t) { byName[key(t)] = m; terms.push(t); });
  });
  // Longest terms first, so "NEO 550" wins over "NEO"
  terms.sort(function (a, b) { return b.length - a.length; });
  var re = new RegExp("(^|[^A-Za-z0-9])(" + (terms.length ? terms : ["\u0000"]).map(function (t) {
    return t.trim().split(/\s+/).map(esc).join("[\\s\\u00a0]+");
  }).join("|") + ")(s?)(?![A-Za-z0-9])", "g");   // "s?": plurals too (CANcoders)

  // Wrap each mention of a part name inside el in a clickable span
  function mark(el) {
    if (!el) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        re.lastIndex = 0;
        if (!re.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var text = n.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var start = m.index + m[1].length;
        frag.appendChild(document.createTextNode(text.slice(last, start)));
        var model = byName[m[2].toLowerCase().replace(/[\s ]+/g, " ")];
        var span = document.createElement("span");
        span.className = "rb-model-ref";
        span.textContent = m[2] + m[3];
        span.setAttribute("role", "button");
        span.setAttribute("tabindex", "0");
        span.setAttribute("data-model", model.name);
        span.title = "View the " + model.name + " in 3D";
        frag.appendChild(span);
        last = start + m[2].length + m[3].length;
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  window.RB_MODELS_MARK = mark;
  // For a "View in 3D" button (Components cards): RB_MODELS_OPEN("Kraken X60", button)
  window.RB_MODELS_HAS = function (name) { return !!byName[(name || "").toLowerCase().replace(/\s+/g, " ")]; };
  window.RB_MODELS_OPEN = function (name, from) {
    var m = byName[(name || "").toLowerCase().replace(/\s+/g, " ")];
    if (m) open(m, from);
  };

  var loader = null;
  function loadViewer() {
    if (!loader) loader = import(new URL(window.RB_MV_SRC, document.baseURI).href);
    return loader;
  }

  function open(model, from) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var wrap = document.createElement("div");
    wrap.className = "rb-model-modal";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", model.name + " 3D model");
    wrap.innerHTML =
      '<div class="rb-model-box">' +
        '<div class="rb-model-head"><span class="rb-model-title"></span><span class="rb-model-tag"><span class="rb-model-modes" role="group" aria-label="View mode">' +
        '<button type="button" class="rb-model-mode is-on" data-mode="3d" aria-pressed="true">3D</button>' +
        '<button type="button" class="rb-model-mode" data-mode="ar" aria-pressed="false" disabled title="Checking for AR…">AR</button>' +
        '</span></span>' +
        '<button type="button" class="rb-model-reset">Reset view</button>' +
        '<button type="button" class="rb-model-close" aria-label="Close">&times;</button></div>' +
        '<div class="rb-model-stage"><div class="rb-model-loading"><span class="rb-model-spin"></span>' +
        '<span class="rb-model-msg">Loading 3D model…</span><span class="rb-model-bar"><i></i></span></div></div>' +
        '<div class="rb-model-help">Drag to rotate · Scroll or pinch to zoom · Right-drag or two-finger drag to move</div>' +
      "</div>";
    wrap.querySelector(".rb-model-title").textContent = model.name;
    document.body.appendChild(wrap);
    document.documentElement.classList.add("rb-model-open");
    var closeBtn = wrap.querySelector(".rb-model-close");
    closeBtn.focus();
    var stage = wrap.querySelector(".rb-model-stage"), loading = wrap.querySelector(".rb-model-loading");
    var bar = wrap.querySelector(".rb-model-bar i"), msg = wrap.querySelector(".rb-model-msg");
    var mv = null, orbit = "35deg 70deg auto";

    function close() {
      wrap.remove();
      document.documentElement.classList.remove("rb-model-open");
      document.removeEventListener("keydown", onKey, true);
      if (from && from.focus) from.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); close(); }
    }
    closeBtn.addEventListener("click", close);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    document.addEventListener("keydown", onKey, true);
    wrap.querySelector(".rb-model-reset").addEventListener("click", function () {
      if (!mv) return;
      mv.cameraOrbit = orbit; mv.cameraTarget = "auto auto auto"; mv.fieldOfView = "auto";
    });

    var arBtn = wrap.querySelector('[data-mode="ar"]'), threeBtn = wrap.querySelector('[data-mode="3d"]');
    function setMode(m) {
      threeBtn.classList.toggle("is-on", m === "3d"); threeBtn.setAttribute("aria-pressed", m === "3d");
      arBtn.classList.toggle("is-on", m === "ar"); arBtn.setAttribute("aria-pressed", m === "ar");
    }
    arBtn.addEventListener("click", function () {
      if (!mv || !mv.canActivateAR) return;
      setMode("ar");
      mv.activateAR();
      // Quick Look and Scene Viewer open outside the page; switch back when the person returns
      var back = function () { if (document.visibilityState === "visible") { setMode("3d"); document.removeEventListener("visibilitychange", back); } };
      setTimeout(function () { document.addEventListener("visibilitychange", back); }, 300);
      setTimeout(function () { if (!document.hidden) setMode("3d"); }, 4000);
    });
    threeBtn.addEventListener("click", function () { setMode("3d"); });

    loadViewer().then(function () {
      if (!wrap.isConnected) return;
      mv = document.createElement("model-viewer");
      mv.setAttribute("src", new URL(model.src, document.baseURI).href);
      mv.setAttribute("alt", "3D model of the " + model.name);
      mv.setAttribute("camera-controls", "");
      mv.setAttribute("touch-action", "none");
      mv.setAttribute("camera-orbit", orbit);
      mv.setAttribute("shadow-intensity", "0.8");
      mv.setAttribute("exposure", "1.05");
      mv.setAttribute("interaction-prompt", "none");
      mv.setAttribute("ar", "");
      mv.setAttribute("ar-modes", "webxr scene-viewer quick-look");
      // Hide model-viewer's own AR button; the AR switch in the header replaces it
      var noBtn = document.createElement("span");
      noBtn.setAttribute("slot", "ar-button"); noBtn.hidden = true;
      mv.appendChild(noBtn);
      if (!reduce) { mv.setAttribute("auto-rotate", ""); mv.setAttribute("rotation-per-second", "18deg"); mv.setAttribute("auto-rotate-delay", "4000"); }
      mv.addEventListener("progress", function (e) { bar.style.width = Math.round(e.detail.totalProgress * 100) + "%"; });
      mv.addEventListener("load", function () {
        loading.classList.add("is-done");
        // AR works on phones and tablets that support it (iPhone/iPad Quick Look, Android Scene Viewer)
        if (mv.canActivateAR) { arBtn.disabled = false; arBtn.title = "View it in your room through the camera"; }
        else arBtn.title = "AR works on phones and tablets: open this page on one to try it";
      });
      mv.addEventListener("ar-status", function (e) {
        var st = e.detail && e.detail.status;
        if (st === "session-started") setMode("ar");
        else if (st === "not-presenting" || st === "failed") setMode("3d");
      });
      mv.addEventListener("error", function (e) {
        var d = e.detail || {}, why = d.sourceError && (d.sourceError.message || d.sourceError);
        msg.textContent = "The 3D model couldn't be loaded." + (d.type || why ? " (" + [d.type, why].filter(Boolean).join(": ") + ")" : "");
        loading.classList.add("is-error");
      });
      stage.appendChild(mv);
    }, function () {
      msg.textContent = "The 3D viewer couldn't be loaded.";
      loading.classList.add("is-error");
    });
  }

  function trigger(e) {
    var t = e.target.closest && e.target.closest(".rb-model-ref");
    if (!t) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    var model = byName[(t.getAttribute("data-model") || "").toLowerCase()];
    if (!model) return;
    e.preventDefault();
    e.stopPropagation();
    open(model, t);
  }
  // Capture phase, so it works inside pop-ups that stop clicks (component cards)
  document.addEventListener("click", trigger, true);
  document.addEventListener("keydown", trigger, true);

  function setup() {
    mark(document.querySelector(".md-content"));
    // Warm the viewer up when someone hovers a part name
    document.addEventListener("pointerover", function (e) {
      if (e.target.closest && e.target.closest(".rb-model-ref")) loadViewer();
    }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
