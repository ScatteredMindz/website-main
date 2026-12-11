# Founders Clinic — multi-page site design

Written 2026-12-08. Builds on `docs/plan.md` (tone, palette, motion rules) and `research/inspiration.md`.

## Intent

Turn the one-page site into a small multi-page site, so a prospective member can go deeper on how care works, what is tested, what membership includes and who the physician is. The homepage stays the front door and keeps its look. Every new page must read as the same site: same tokens, same glass recipes, same slow motion, same plain voice. No page should feel like a template repeat of another.

## Goals

- Five pages: Home, How it works, Tests, Membership, Physician.
- A menu on every page: a dropdown with a clear background, page titles floating over the page.
- Homepage "Three parts" section rebuilt as a hover-reveal method section, modelled on Biograph's "How Biograph works".
- A Tests page built around an animated orbit ring of tests, each with its real photo and a hover bubble.
- Strong, real photography throughout, all free-licence and logged.

## Non-goals

- No new copy claims beyond what the clinic offers. The test list below needs the clinic's confirmation before launch.
- No Privacy / Terms pages in this pass (still an open item in `docs/plan.md`).
- No blog, FAQ page, patient login, booking system or CMS.
- Form delivery stays as is (`FORM_ENDPOINT` in `js/main.js`).

## Anti-goals (fails even if it works)

- Eyebrow headers: no small uppercase kicker above a heading, anywhere.
- Static, generated-looking diagrams. Any diagram is animated and minimal.
- Repetition: the same card grid or layout used twice in a row, or the same photo on two pages.
- Glass on flat colour where it isn't needed. Glass prefers a photo or video behind it; flat colour is allowed when a design genuinely calls for it.
- Naming peptides or promising specific therapies (rule from `docs/plan.md`).
- Copying Biograph's photos, copy or app screenshots.
- MRI or CT anywhere in the test list.

## Constraints

- Plain HTML, CSS and JS, no build step. Static hosting.
- All styling through tokens in `css/styles.css`. The palette may grow: new colours are welcome for diagrams, the ring categories and accents, added as named tokens (landscape names preferred) so they stay consistent.
- Motion: 0.8–2.4s, `--ease`, no bounce; everything respects `prefers-reduced-motion`.
- Touch devices have no hover: every hover reveal needs a scroll or tap equivalent.
- Copy: plain declarative sentences, no "it's not X, it's Y", no italics.
- Golden Gate imagery stays on the homepage only (top and bottom).

## Approaches considered (Tests page centrepiece)

| | Approach | Trade-off | Outcome |
|---|---|---|---|
| A | **Orbit ring**: tests as small round photos on a slowly turning ring; hover pauses it and opens a glass bubble in the centre | Whole system visible at once; busy with ~19 photos, solved by fogging them until hovered | **Chosen by the user** |
| B | Scroll dial: a large arc turns as you scroll, one test at a time in focus | Cinematic and mobile-native; never shows the whole set; long scroll | Not chosen |
| C | Four small rings, one per category | Easy to scan; four similar widgets in a row is the repetition we want to avoid | Not chosen |

Structural calls (mine, stated to the user, not objected to): plain static pages; nav and footer markup repeated in each HTML file (no JS injection, so pages work without JS); one shared stylesheet plus page-specific sections in it; images from Pexels only.

## Site map and file layout

```
index.html              Home
how-it-works.html       How it works
tests.html              Tests
membership.html         Membership
physician.html          Physician
css/styles.css          shared tokens and components, plus page sections
js/main.js              nav, menu, reveals, fog, form (shared)
js/orbit.js             Tests page ring only
assets/img/tests/       one photo per test
assets/img/pages/       photos for the new pages
```

Nav links: How it works · Tests · Membership · Physician. The wordmark goes Home. "Request an introduction" goes to `membership.html#request`.

## The menu

- Desktop and mobile both use one toggle, labelled "Menu" (text, not a hamburger icon), beside the wordmark-and-CTA nav bar. This replaces the inline links and fixes today's missing mobile nav.
- Opening it drops a full-width panel from under the bar. The panel has **no tint**: just a heavy backdrop blur of the page behind, so the page fogs over and the titles float on it.
- Page titles are large (`--step-title` scale, weight 300), stacked, left-aligned in the `.wrap`. They fade and rise 8px in sequence (60ms stagger, 900ms, `--ease`). The current page is marked by full opacity; others sit at 0.7 and come up on hover.
- Text colour follows the nav state: light over the hero, ink once the nav is solid.
- Closes on Escape, on a link click, on the toggle, or on clicking outside. Focus moves into the menu on open and back to the toggle on close. `aria-expanded` on the toggle.

## Homepage changes

Keep: hero video, intro glass panel, physician block (shortened, with a link to the Physician page), ecosystem list, care steps, membership panel, footer.

Keep the **"Three parts, repeated over years."** heading and its intro paragraph. Rebuild the cards under it:

- Below the intro paragraph, a small text link "See how it works" to `how-it-works.html`. Then the cards.
- Three tall photo cards (Measure, Interpret, Sustain) side by side; the step title and one line of text sit **below** each card, not on it.
- **Hover reveal** (the Biograph pattern, in our fog language): the photo fogs over (blur and pale wash, reusing the `--fog-amount` mechanism), then a glass panel fades in showing what is inside that step:
  - **Measure**: a ring of small round test photos around "19 tests, at home or at work". Links to the Tests page.
  - **Interpret**: a glass "results review" panel listing the body systems covered (heart, metabolism, hormones, inflammation, genetics), each with a thin animated bar. Labelled as an example. No invented patient data or risk verdicts.
  - **Sustain**: a short plan checklist (training, protein, sleep, repeat labs at 3 months), ticks drawing in one by one. Labelled as an example plan.
- Touch: the card nearest the screen centre reveals; the others stay as photos.
- Tablet (≤900px): cards become a horizontal swipe row at 80% width, instead of today's near-full-screen stack.
- Reduced motion: overlays show without the fog transition; the photo stays visible behind them.

Also fix from the earlier review: credentials text contrast (`--ink-faint` on `--fog-deep` is 2.5:1, use `--ink-soft`), and remove the "Scroll" label bleed under the intro panel.

## How it works page

Purpose: the full process, and what membership feels like week to week ("what is a daily thing").

1. **Opening**: full-bleed photo (Bay Area morning, not the bridge), page title "How it works." with one sentence, in a `.glass` panel lower left.
2. **The first month**: four steps (Introduction, Assessment, Results review, Plan). Layout: alternating photo and text rows, so it does not repeat the homepage's 4-up glass grid.
3. **A year of membership**: an **animated timeline**. A thin line draws itself left to right as it scrolls into view; quarterly points (baseline, first review, repeat labs, annual reassessment) appear in turn with a short label each. Built in CSS and SVG; may introduce new palette tokens.
4. **Between visits**: what everyday membership looks like: messaging Dr. Raisoni, wearable and glucose data reviewed, plan adjustments. Shown as a two-column editorial block beside a pinned photo (the sticky pattern already used on the homepage).
5. **Where care happens**: home, office, by video. Three wide photos in a row with captions beneath.
6. **Closing band**: link to Membership.

## Tests page

1. **Opening**: title "What we test." and one sentence about mobile testing with trusted vendors. No hero photo: the ring is the hero, sitting on the `--fog` background.
2. **The orbit ring** (`js/orbit.js`):
   - Desktop: a ring about 560px across. 19 round photos (56px) evenly placed, turning one full revolution every 120s. Faint concentric arcs (1px, `--line`) behind; each of the four categories has a thin arc segment in its own tone (starting from `--dawn`, `--bridge`, `--hills`, `--water`; new tones may be added as tokens if these don't separate well).
   - Photos start fogged (soft blur, pale wash). Hover or focus on one: the ring eases to a stop, that photo clears and scales to 1.15, and a **glass bubble** in the centre of the ring shows the larger photo (circular crop), the test name, its category and one sentence. Leaving resumes rotation after 1.2s.
   - Each item is a `<button>` so keyboard users can tab through; the bubble updates in an `aria-live` region.
   - Mobile (<700px): the ring becomes a large half-arc below the bubble; swiping turns it, and the item at the top is selected. Tapping an item selects it.
   - Reduced motion: no rotation; selection still works.
3. **By category**: below the ring, a plain editorial list of all tests in four groups (the `dl` list style from the homepage's ecosystem section, in a different arrangement: four columns on desktop). This is what screen readers and search engines get in full.
4. **How testing works**: collection at home or office, vendor partners (not named), all results interpreted in one place by Dr. Raisoni. One photo beside text.
5. **Closing band**: link to Membership.

### Test list (draft, clinic to confirm)

| Category | Tests |
|---|---|
| Blood and genetics (`--dawn`) | Advanced blood panel; Multi-cancer early detection blood test; Omega-3 balance; Whole-genome sequencing; Hereditary disease screening |
| Heart and imaging (`--bridge`) | Echocardiogram; Electrocardiogram (ECG); Carotid ultrasound; X-ray; Retinal imaging |
| Body and fitness (`--hills`) | VO₂ max; DEXA body composition; Grip strength; Movement analysis; Vitals and physical exam |
| Daily life (`--water`) | Continuous glucose monitoring; At-home sleep test; Neurocognitive testing; Hearing test |

19 tests. Each needs one photo: real equipment or the activity, warm natural light, no stock doctors.

## Membership page

1. **Opening**: title "Membership." and the price, set large and light as on the homepage, over a landscape photo with `.glass`.
2. **What's included**: the three groups from the homepage ecosystem list, expanded, in a two-column layout with a sticky photo. A different photo from the homepage's.
3. **How joining works**: Request, Introduction call, Welcome assessment. Three short numbered paragraphs in a single column, no cards.
4. **Good to know**: not insurance (keep your coverage), not emergency care, adults not on Medicare, small intake. Short `dl`.
5. **Request form** (`id="request"`): the same glass form panel and JS as the homepage, over a different landscape.

## Physician page

1. **Opening**: large portrait (the existing `physician.jpg`) beside his name and role. No glass needed here: fog-deep background.
2. **Letter**: the full letter in his voice, single column, `--step-lead` size. Marked DRAFT for his approval, as now.
3. **How I practise**: three or four principles (find problems early, explain clearly, don't over-treat, stay over years), editorial list.
4. **Focus areas**: the four focus items from the homepage.
5. **Credentials**: placeholder, DRAFT.
6. **Closing band**: link to Membership.

## Shared pieces

- **Closing band** (How it works, Tests, Physician): a photo strip with a single `.glass` line "Request an introduction." and a button. Each page uses a different photo.
- **Footer**: gains the four page links.
- **Page openings** deliberately differ (photo with glass, ring on fog, photo with price, portrait on fog-deep).

## Photography

- Source: Pexels only (free licence). Every file logged in `assets/img/README.md` with its Pexels ID.
- About 19 test photos plus about 10 page photos. Compressed to about 2000px on the long edge for page photos, 600px for test photos, JPG, under 500 KB and 120 KB respectively.
- Style: dawn or golden hour, natural light, real people aged 40–65 where people appear, Bay Area outdoors where landscape appears. No photo appears on two pages.
- Downloading needs your go-ahead: approving this design also approves downloading these Pexels files into `assets/img/`.

## Left to the builder

- Exact copy for new sections, in the existing voice (draft; flagged for the clinic's review where it makes medical claims).
- Exact ring sizes and breakpoints, tuned in the browser.
- Which Pexels photo fits each slot.

## Calls I made (check these)

1. The menu is a "Menu" text toggle on all screen sizes, not inline links on desktop.
2. "What is a daily thing" became the "Between visits" section of How it works.
3. Test list of 19 (above), excluding MRI and CT.
4. (User decision) The homepage keeps "Three parts, repeated over years."; only its cards change.
5. The homepage keeps its ecosystem and care sections; the new pages expand on them rather than replacing them.
6. Homepage hover panels use example content, labelled as examples, never invented patient results.
