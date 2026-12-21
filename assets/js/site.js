(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_COLORS = { light: "#ede6d9", dark: "#080d16" };

  // Privacy-friendly analytics (GoatCounter: no cookies, no personal data).
  // Set your site code from goatcounter.com to enable; empty string disables.
  var ANALYTICS = "";

  function initAnalytics() {
    if (!ANALYTICS) return;
    var s = document.createElement("script");
    s.defer = true;
    s.dataset.goatcounter = "https://" + ANALYTICS + ".goatcounter.com/count";
    s.src = "//gc.zgo.at/count.js";
    document.head.appendChild(s);
  }

  /* ---------- theme ---------- */

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (persist) {
      try {
        window.localStorage.setItem("theme", theme);
      } catch (err) {
        /* storage blocked: the choice just will not persist */
      }
    }
  }

  function initTheme() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    applyTheme(currentTheme(), false);
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* ---------- mobile nav ---------- */

  function initNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (!header || !toggle || !menu) return;

    function setOpen(open) {
      header.setAttribute("data-menu", open ? "open" : "closed");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = toggle.querySelector(".control-label") || toggle;
      label.textContent = open ? "Close" : "Menu";
    }

    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(header.getAttribute("data-menu") !== "open");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.getAttribute("data-menu") === "open") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- article rail: TOC state + copy link ---------- */

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function initArticleUI() {
    var layout = document.querySelector(".post-layout");
    if (!layout) return;

    var toc = layout.querySelector(".post-toc");
    var toggle = toc && toc.querySelector(".toc-toggle");
    if (toc && toggle) {
      var setToc = function (open) {
        toc.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      };
      setToc(false);
      toggle.addEventListener("click", function () {
        setToc(!toc.classList.contains("is-open"));
      });
      toc.addEventListener("click", function (event) {
        var link = event.target.closest && event.target.closest(".toc-list a");
        if (link && !window.matchMedia("(min-width: 1080px)").matches) setToc(false);
      });
    }

    var entries = [];
    if (toc) {
      Array.prototype.forEach.call(toc.querySelectorAll(".toc-list a"), function (link) {
        var id = link.getAttribute("href").slice(1);
        try { id = decodeURIComponent(id); } catch (err) { /* keep raw id */ }
        var el = document.getElementById(id);
        if (el) entries.push({ link: link, el: el });
      });
    }

    if (entries.length) {
      var header = document.querySelector(".site-header");
      var offset = function () {
        return (header ? header.offsetHeight : 0) + 24;
      };
      var setActive = function () {
        var limit = offset();
        var current = null;
        entries.forEach(function (entry) {
          if (entry.el.getBoundingClientRect().top <= limit) current = entry;
        });
        entries.forEach(function (entry) {
          var on = entry === current;
          entry.link.classList.toggle("is-active", on);
          if (on) entry.link.setAttribute("aria-current", "location");
          else entry.link.removeAttribute("aria-current");
        });
      };

      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(setActive, {
          rootMargin: "-" + offset() + "px 0px -65% 0px",
          threshold: 0,
        });
        entries.forEach(function (entry) { observer.observe(entry.el); });
      } else {
        var scheduled = false;
        window.addEventListener("scroll", function () {
          if (scheduled) return;
          scheduled = true;
          window.requestAnimationFrame(function () {
            scheduled = false;
            setActive();
          });
        }, { passive: true });
      }
      window.addEventListener("resize", setActive);
      setActive();
    }

    Array.prototype.forEach.call(layout.querySelectorAll("[data-copy-link]"), function (button) {
      if (!navigator.clipboard && !document.queryCommandSupported) {
        button.hidden = true;
        return;
      }
      var timer = null;
      var restore = function () {
        button.classList.remove("is-copied");
        button.setAttribute("aria-label", "Copy link");
        button.setAttribute("title", "Copy link");
      };
      button.addEventListener("click", function () {
        var canonical = document.querySelector('link[rel="canonical"]');
        var url = canonical && canonical.href ? canonical.href : window.location.href;
        copyText(url).then(function (ok) {
          window.clearTimeout(timer);
          if (!ok) {
            button.setAttribute("aria-label", "Copy failed");
            button.setAttribute("title", "Copy failed");
            timer = window.setTimeout(restore, 1800);
            return;
          }
          button.classList.add("is-copied");
          button.setAttribute("aria-label", "Link copied");
          button.setAttribute("title", "Link copied");
          timer = window.setTimeout(restore, 1800);
        });
      });
    });
  }

  window.ZeinUI = { article: initArticleUI };

  /* ---------- local clock (hero readout) ---------- */

  // Real time in the visitor's browser, formatted for the owner's zone
  // (East Java, GMT+7). The markup already says GMT+7, so a browser without
  // Intl or a blocked Intl data path just keeps the static fallback.
  function initClock() {
    var el = document.getElementById("localClock");
    if (!el || !window.Intl || !Intl.DateTimeFormat) return;
    var zone = el.getAttribute("data-tz") || "Asia/Jakarta";
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    } catch (err) {
      return;
    }
    function tick() {
      var now = new Date();
      el.textContent = fmt.format(now) + " WIB";
      el.setAttribute("datetime", now.toISOString());
    }
    tick();
    window.setInterval(tick, 10000);
  }

  function init() {
    initTheme();
    initNav();
    setYear();
    initClock();
    initArticleUI();
    initAnalytics();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
