// Different OS - slide engine + theme toggle.
// Vanilla JS, no dependencies. Loaded with `defer` so the DOM is ready.

(function () {
  "use strict";

  // ---------- Theme toggle ----------
  // We store the user's explicit choice in localStorage. When unset, the page
  // honors the system preference via CSS `@media (prefers-color-scheme: dark)`.
  const THEME_KEY = "different-os:theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  })();
  applyTheme(savedTheme);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme");
      let next;
      if (current === "dark") next = "light";
      else if (current === "light") next = "dark";
      else {
        // No explicit choice yet - flip from whatever the system shows.
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        next = prefersDark ? "light" : "dark";
      }
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
    });
  }

  // ---------- Slide engine ----------
  const deck = document.getElementById("deck");
  if (!deck) return; // about page etc. - nothing else to do

  const slides = Array.from(deck.querySelectorAll(".slide"));
  if (slides.length === 0) return;

  const dotsHost = document.getElementById("dots");
  const counter = document.getElementById("counter");
  const progressBar = document.getElementById("progress-bar");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  let index = 0;

  // Build slide indicator dots
  const dots = slides.map(function (slide, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", function () { goTo(i); });
    dotsHost && dotsHost.appendChild(dot);
    return dot;
  });

  function clamp(n) {
    if (n < 0) return 0;
    if (n > slides.length - 1) return slides.length - 1;
    return n;
  }

  function render() {
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === index);
      slide.classList.toggle("is-prev", i < index);
      slide.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-selected", i === index ? "true" : "false");
      dot.tabIndex = i === index ? 0 : -1;
    });
    if (counter) counter.textContent = (index + 1) + " / " + slides.length;
    if (progressBar) {
      const pct = slides.length === 1 ? 100 : (index / (slides.length - 1)) * 100;
      progressBar.style.width = pct + "%";
    }
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === slides.length - 1;
  }

  function goTo(n, opts) {
    const target = clamp(n);
    if (target === index) return;
    index = target;
    render();
    if (!opts || !opts.silent) {
      // Sync URL hash for deep linking without scrolling.
      const newHash = "#/" + (index + 1);
      if (window.location.hash !== newHash) {
        history.replaceState(null, "", newHash);
      }
    }
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  // Initial slide from hash, if present.
  function readHash() {
    const m = /^#\/(\d+)$/.exec(window.location.hash);
    if (m) {
      const n = parseInt(m[1], 10) - 1;
      if (!isNaN(n)) {
        index = clamp(n);
      }
    }
  }
  readHash();
  render();

  window.addEventListener("hashchange", function () {
    const before = index;
    readHash();
    if (index !== before) render();
  });

  // Buttons
  if (prevBtn) prevBtn.addEventListener("click", prev);
  if (nextBtn) nextBtn.addEventListener("click", next);

  // Keyboard
  window.addEventListener("keydown", function (e) {
    // Don't hijack typing in form fields.
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
        e.preventDefault();
        next();
        break;
      case " ": // space
        // Only treat space as "next" when nothing focusable is targeted.
        if (!t || (t.tagName !== "BUTTON" && t.tagName !== "A")) {
          e.preventDefault();
          next();
        }
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        prev();
        break;
      case "Home":
        e.preventDefault();
        goTo(0);
        break;
      case "End":
        e.preventDefault();
        goTo(slides.length - 1);
        break;
    }
  });

  // Touch / swipe
  let touchStartX = null;
  let touchStartY = null;
  let touchStartT = 0;
  deck.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartT = Date.now();
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const dt = Date.now() - touchStartT;
    touchStartX = touchStartY = null;
    // Swipe must be mostly horizontal, fast enough, and far enough.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 600) {
      if (dx < 0) next(); else prev();
    }
  }, { passive: true });
})();
