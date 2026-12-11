# Founders Clinic multi-page site — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the one-page site into five static pages with a shared fog menu, a hover-reveal method section on the homepage and an orbit ring of tests.

**Architecture:** Static HTML pages sharing `css/styles.css` and `js/main.js`; `js/orbit.js` only on the Tests page. Nav and footer markup are repeated per page. No build step.

**Tech Stack:** HTML, CSS (custom properties, backdrop-filter, sticky), vanilla JS (IntersectionObserver, requestAnimationFrame). Python `http.server` for local preview.

**Spec:** `docs/superpowers/specs/2026-12-08-multipage-design.md`

## Global Constraints

- No eyebrow headers anywhere.
- Motion 0.8–2.4s with `--ease`; nothing bounces; `prefers-reduced-motion` disables rotation, transitions and video.
- Copy: plain declarative sentences, no "it's not X, it's Y", no italics, never name peptides.
- No MRI or CT. Test list is the 19 tests in the spec.
- Golden Gate imagery only on the homepage. No photo used on two pages.
- New colours are added as named tokens in `:root`.
- Images: Pexels only, logged in `assets/img/README.md` with IDs. Page photos ≤ 2000px / 500 KB, test photos 600px / 120 KB.

## Review Focus

1. Touch devices: method cards and ring must work with no hover (scroll-centre reveal; tap or swipe on ring).
2. Keyboard: menu opens and closes with Enter/Escape and traps nothing; ring items reachable by Tab and update the bubble.
3. Menu open over the hero vs. over a light section: titles stay legible in both nav states.
4. 375px width: no horizontal overflow on any page; ring becomes a half-arc.
5. Reduced motion: ring does not rotate, timeline shows fully drawn, overlays still reachable.

---

### Task 1: Photography

**Files:** Create `assets/img/tests/*.jpg` (19), `assets/img/pages/*.jpg` (~10); Modify `assets/img/README.md`.

- [ ] Find a Pexels photo per slot (test equipment or activity; Bay Area outdoors for page photos; warm light; no stock doctors).
- [ ] Download, resize with `sips` (tests 600px long edge, pages 2000px), confirm sizes under the limits.
- [ ] Log each file with its Pexels ID in the README.

### Task 2: Shared nav, fog menu, footer

**Files:** Modify `css/styles.css` (nav, new `.menu` block, footer), `js/main.js` (menu toggle), `index.html` (nav, footer).

**Produces:** markup pattern `<button class="nav__toggle" aria-expanded aria-controls="menu">Menu</button>` + `<div class="menu" id="menu" hidden>` with `.menu__link` items, `aria-current="page"` on the current one. Copied into every page.

- [ ] Menu: no tint, heavy backdrop blur, titles at `--step-title`, weight 300, 60ms stagger.
- [ ] JS `initMenu()`: toggle, Escape, outside click, link click close; focus first link on open, return focus on close.
- [ ] Verify at 1440 and 375 over hero and over a light section; check Review Focus 2 and 3.

### Task 3: Homepage method cards with hover reveal

**Files:** Modify `index.html` (method section), `css/styles.css` (method), `js/main.js` (touch reveal).

- [ ] Keep heading and paragraph; add "See how it works" text link.
- [ ] Cards: photo card, step title and line below. Overlay `.reveal` per card: Measure ring of test photos + "19 tests, at home or at work" linking to tests; Interpret systems list with animated bars, "Example"; Sustain checklist with ticks drawing in, "Example plan".
- [ ] Hover/focus-within: `--fog-amount` to 1, overlay in. Touch (`hover: none`): card nearest viewport centre gets `.is-revealed`.
- [ ] ≤900px: horizontal swipe row, cards 80% width with scroll-snap.
- [ ] Fix credentials contrast and the "Scroll" bleed.

### Task 4: Tests page and orbit ring

**Files:** Create `tests.html`, `js/orbit.js`; Modify `css/styles.css`.

**Interfaces:** `orbit.js` reads items from `[data-orbit] [data-test]` buttons with `data-name`, `data-group`, `data-text`, `data-img`; writes into `[data-orbit-bubble]` (`aria-live="polite"`).

- [ ] Ring: ~560px, 56px photos, 120s per revolution via rAF; pause on hover/focus, resume 1.2s after leave; selected photo clears and scales 1.15; category arcs in SVG.
- [ ] <700px: half-arc, swipe rotates, top item selected; tap selects.
- [ ] Category list (four columns), "How testing works", closing band.

### Task 5: How it works page

**Files:** Create `how-it-works.html`; Modify `css/styles.css`, `js/main.js` (timeline draw on intersect).

- [ ] Opening photo + glass panel; first-month alternating rows; animated year timeline (SVG line draws, four points appear); Between visits with sticky photo; where care happens (three photos); closing band.

### Task 6: Membership and Physician pages

**Files:** Create `membership.html`, `physician.html`; Modify `css/styles.css`.

- [ ] Membership: opening with price over photo; included (two-column + sticky photo); how joining works; good to know; form `#request` (shares form JS).
- [ ] Physician: portrait + name; letter (DRAFT); how I practise; focus areas; credentials (DRAFT); closing band.
- [ ] Homepage physician block gets a link to `physician.html`; nav CTA points to `membership.html#request`.

### Task 7: Verify everything

- [ ] Each page at 1440, 768, 375: screenshots, no horizontal overflow, no console errors, no 404s.
- [ ] Review Focus 1–5 checked by hand in the browser.
- [ ] Update `docs/plan.md` page structure and open items.
