# Implementation Plan

This document is the build-out roadmap for the Different-OS site. It's intentionally lightweight — the project is small, static, and meant to be readable end-to-end.

## Guiding principles

1. **Static, no framework.** Plain HTML, CSS, vanilla JS. No build step. Anyone can clone and edit.
2. **Presentation-first.** Content is structured as slides, not long-scroll pages. Each topic = one slide.
3. **Balanced.** No OS is "the best." Pros and cons are listed honestly for all three.
4. **Cloudflare Pages-native.** Use `_headers` / `_redirects` rather than introducing a config language we don't need.
5. **Accessible by default.** Keyboard navigation, semantic HTML, sufficient contrast, light/dark mode.

## Phase 1 — Documentation (this PR)

- [x] `README.md` — what the project is, structure, how to run it.
- [x] `docs/IMPLEMENTATION_PLAN.md` — this file.
- [x] `docs/CONTENT.md` — source-of-truth for OS facts and claims, so content edits don't drift.
- [x] `about/index.html` — proper About page (not the placeholder).

## Phase 2 — Front-end skeleton (this PR)

- [x] Replace placeholder `index.html` with a slide-deck container (`<main>` of `<section class="slide">`s).
- [x] Top bar: site title, slide counter, theme toggle.
- [x] Bottom bar: previous / next buttons, slide indicator dots, progress bar.
- [x] `assets/css/styles.css` — slide layout, transitions, responsive rules, light/dark themes.
- [x] `assets/js/main.js` — slide engine:
  - keyboard (`←` `→` `Space` `Home` `End` `PageUp` `PageDown`)
  - touch swipe (horizontal)
  - hash routing (`#/3`)
  - theme toggle with `localStorage` persistence
  - slide indicator clicks

## Phase 3 — Content (this PR)

Slide order (subject to iteration):

1. **Title** — "Choosing your OS: Windows, macOS, Linux"
2. **Why this matters** — the OS shapes everything you do on a computer.
3. **Meet the contenders** — three-card overview of Windows / macOS / Linux.
4. **Windows** — origin, market position, signature traits.
5. **macOS** — origin, market position, signature traits.
6. **Linux** — origin, distros, signature traits.
7. **Comparison: Hardware** — what hardware each runs on.
8. **Comparison: Software & ecosystem** — app availability, stores.
9. **Comparison: Cost** — OS price, hardware price floor, ongoing cost.
10. **Comparison: Customization & control** — how much you can change.
11. **Comparison: Gaming** — current state of play.
12. **Comparison: Development** — DX, terminals, package managers.
13. **Comparison: Privacy & telemetry** — defaults, opt-outs.
14. **Comparison: Learning curve & support** — getting unstuck.
15. **Windows — pros & cons.**
16. **macOS — pros & cons.**
17. **Linux — pros & cons.**
18. **Choose your OS** — criteria checklist / "if you mostly... pick X" guide.
19. **Summary.**
20. **Further reading & about.**

## Phase 4 — Cloudflare Pages config (this PR)

- [x] `_headers` — basic security headers (CSP-light, `X-Content-Type-Options`, `Referrer-Policy`), cache rules for `/assets/`.
- [x] `_redirects` — keep clean URLs working (`/about` → `/about/`).

## Phase 5 — Polish (follow-up)

Out of scope for the initial PR; tracked for later:

- Open Graph / Twitter Card meta tags + a shareable preview image.
- Print stylesheet (so the deck prints as a handout).
- A "reading mode" toggle that lays all slides out vertically for accessibility.
- Slide deep-linking by slug (`#/comparison-gaming`) rather than index.
- Lighthouse pass + axe accessibility audit.
- Add `sitemap.xml` and `robots.txt`.

## Out of scope (deliberately)

- Server-side rendering, SSGs, frameworks.
- A CMS or database. Content lives in the HTML, on purpose.
- Multi-language support. English-only for v1.
- Comparisons of mobile OSes (iOS, Android) or niche desktops (BSD, Haiku, etc.).
