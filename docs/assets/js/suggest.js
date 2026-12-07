/* The Legacy: suggestion form (Microsoft Forms).
   When extra.suggestions.form is set in mkdocs.yml (and the site is online),
   "Suggest a change to this page" opens the form in a pop-up with the page filled in,
   the Suggest a Change page shows the form inline, and the Editor Guide gets a
   button to the responses. Otherwise links keep going to the Suggest a Change page. */
(function () {
  var cfg = window.RB_SUGGEST || {};
  var form = (cfg.form || "").trim();
  var online = form && location.protocol !== "file:" && navigator.onLine !== false;

  function formUrl(pageLabel) {
    var url = form;
    if (url.indexOf("PAGE") !== -1) url = url.replace("PAGE", encodeURIComponent(pageLabel));
    return url + (url.indexOf("?") === -1 ? "?" : "&") + "embed=true";
  }

  function frame(pageLabel, title) {
    var f = document.createElement("iframe");
    f.src = formUrl(pageLabel);
    f.title = title;
    f.loading = "lazy";
    f.setAttribute("allowfullscreen", "");
    return f;
  }

  function popup(pageLabel) {
    var wrap = document.createElement("div");
    wrap.className = "rb-suggest-modal";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Suggest a change");
    wrap.innerHTML =
      '<div class="rb-suggest-box">' +
        '<div class="rb-suggest-head"><span>Suggest a change</span>' +
        '<a class="rb-suggest-newtab" target="_blank" rel="noopener">Open in a new tab</a>' +
        '<button type="button" class="rb-suggest-close" aria-label="Close">&times;</button></div>' +
      "</div>";
    var box = wrap.querySelector(".rb-suggest-box");
    box.appendChild(frame(pageLabel, "Suggestion form"));
    wrap.querySelector(".rb-suggest-newtab").href = formUrl(pageLabel).replace(/[?&]embed=true$/, "");
    document.body.appendChild(wrap);
    document.documentElement.classList.add("rb-suggest-open");
    var last = document.activeElement;
    var closeBtn = wrap.querySelector(".rb-suggest-close");
    closeBtn.focus();
    function close() {
      wrap.remove();
      document.documentElement.classList.remove("rb-suggest-open");
      document.removeEventListener("keydown", onKey);
      if (last && last.focus) last.focus();
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    closeBtn.addEventListener("click", close);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    document.addEventListener("keydown", onKey);
  }

  function setup() {
    if (online) {
      document.querySelectorAll(".rb-suggest-link").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          var title = a.getAttribute("data-page") || document.title;
          popup(title + " (" + location.href.split("#")[0] + ")");
        });
      });
      document.querySelectorAll(".rb-suggest-embed").forEach(function (box) {
        box.innerHTML = "";
        box.classList.add("is-on");
        box.appendChild(frame("Any page", "Suggestion form"));
      });
    }
    var resp = (cfg.responses || "").trim();
    document.querySelectorAll(".rb-suggest-queue").forEach(function (el) {
      if (resp && online) {
        var a = document.createElement("a");
        a.className = "md-button md-button--primary";
        a.href = resp;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Open the suggestion queue";
        el.innerHTML = "";
        el.appendChild(a);
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
