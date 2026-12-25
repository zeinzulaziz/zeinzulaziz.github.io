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

  /* ---------- testimonial slider (home) ---------- */

  // Scroll snap and native scrolling already work without this script; here
  // we only wire the buttons/markers, keep the counter in step, and announce
  // the settled review to screen readers.
  function initReviews() {
    var slider = document.querySelector("[data-reviews]");
    if (!slider) return;
    var track = slider.querySelector("[data-review-track]");
    var prev = slider.querySelector("[data-review-prev]");
    var next = slider.querySelector("[data-review-next]");
    var count = slider.querySelector("[data-review-count]");
    var status = slider.querySelector("[data-review-status]");
    var markers = slider.querySelector("[data-review-markers]");
    var cards = track ? Array.prototype.slice.call(track.children) : [];
    if (!track || !cards.length || !prev || !next) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var total = cards.length;
    var current = 0;
    var announced = 0;
    // Where the last button press is taking the track. Rapid clicks build on
    // this instead of on the in-flight scroll position, which would lag behind.
    var pendingIndex = null;

    var markerButtons = [];
    if (markers) {
      cards.forEach(function (card, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", "Go to review " + (i + 1));
        btn.addEventListener("click", function () { scrollToCard(i); });
        markers.appendChild(btn);
        markerButtons.push(btn);
      });
    }

    function pad(n) { return n < 10 ? "0" + n : String(n); }

    function leftOf(card) {
      return card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    }

    function maxScroll() {
      return Math.max(0, track.scrollWidth - track.clientWidth);
    }

    function nearestIndex() {
      var pos = track.scrollLeft;
      var best = 0;
      var bestDist = Infinity;
      for (var i = 0; i < total; i++) {
        var d = Math.abs(leftOf(cards[i]) - pos);
        if (d < bestDist - 0.5) { bestDist = d; best = i; }
      }
      return best;
    }

    function paint(index) {
      current = index;
      if (count) count.textContent = pad(index + 1) + " / " + pad(total);
      markerButtons.forEach(function (btn, i) {
        if (i === index) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
    }

    function paintButtons() {
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= maxScroll() - 1;
    }

    function announce() {
      pendingIndex = null;
      var index = nearestIndex();
      paint(index);
      paintButtons();
      if (index !== announced) {
        announced = index;
        if (status) status.textContent = "Review " + (index + 1) + " of " + total;
      }
      // A control that becomes disabled cannot keep focus; hand it to the other.
      if (next.disabled && document.activeElement === next) prev.focus();
      else if (prev.disabled && document.activeElement === prev) next.focus();
    }

    function scrollToCard(index) {
      index = Math.max(0, Math.min(total - 1, index));
      pendingIndex = index;
      track.scrollTo({
        left: Math.min(leftOf(cards[index]), maxScroll()),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    }

    function targetIndex() {
      return pendingIndex !== null ? pendingIndex : nearestIndex();
    }

    prev.addEventListener("click", function () {
      scrollToCard(targetIndex() - 1);
    });
    next.addEventListener("click", function () {
      scrollToCard(targetIndex() + 1);
    });

    // Live feedback during the scroll: at most one marker/counter write per frame.
    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var index = nearestIndex();
        if (index !== current) paint(index);
      });
    }, { passive: true });

    // Buttons and the spoken announcement wait until the scroll settles.
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", announce);
    } else {
      var settleTimer = null;
      track.addEventListener("scroll", function () {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(announce, 140);
      }, { passive: true });
    }

    paint(0);
    paintButtons();
  }

  function init() {
    initTheme();
    initNav();
    setYear();
    initClock();
    initArticleUI();
    initReviews();
    initAnalytics();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
