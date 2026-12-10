/* Theme toggle, active-section highlighting, and the themed visitor counter. */
(function () {
  "use strict";

  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  // --- Visitor counter: load the image that matches the theme ---
  var counter = document.querySelector(".flag-counter img[data-light]");

  function syncCounter() {
    if (!counter) return;
    var src = counter.getAttribute("data-" + currentTheme());
    if (src && counter.getAttribute("src") !== src) counter.setAttribute("src", src);
  }

  syncCounter();

  // --- Theme toggle ---
  var toggle = document.querySelector(".theme-toggle");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage unavailable: the choice lasts for this page only */
      }
      syncCounter();
    });
  }

  // Follow system changes until the visitor picks a theme explicitly.
  if (window.matchMedia) {
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (event) {
      var saved = null;
      try {
        saved = localStorage.getItem("theme");
      } catch (e) {
        /* ignore */
      }
      if (saved === "light" || saved === "dark") return;
      root.setAttribute("data-theme", event.matches ? "dark" : "light");
      syncCounter();
    };
    if (media.addEventListener) media.addEventListener("change", onSystemChange);
  }

  // --- Highlight the section currently in view (home page only) ---
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[data-section]"));
  var sections = links
    .map(function (link) {
      return document.getElementById(link.getAttribute("data-section"));
    })
    .filter(Boolean);

  if (sections.length) {
    var ticking = false;

    var update = function () {
      ticking = false;
      var marker = window.scrollY + window.innerHeight * 0.3;
      var active = null;
      for (var i = 0; i < sections.length; i++) {
        var top = sections[i].getBoundingClientRect().top + window.scrollY;
        if (top <= marker) active = sections[i].id;
      }
      // At the very bottom, the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1].id;
      }
      links.forEach(function (link) {
        var on = link.getAttribute("data-section") === active;
        link.classList.toggle("is-active", on);
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }
})();
