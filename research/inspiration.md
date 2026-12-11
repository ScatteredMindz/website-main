# Founders Clinic — Design Inspiration Brief

Researched 2026-12-07. Every site below was opened and checked in a browser.

## The two reference sites

### Biograph — biograph.com
*Preventive health / longevity clinic. Built in Framer.*

- **Hero:** full-bleed night photo of the glass clinic building, lit from inside. Short serif-free headline ("Act now, live longer"), one white pill CTA. The building is the brand.
- **The glass card you liked** ("1. Complete your health assessment"): a 3-step "How it works" section. Each step is a large rounded card with an image or video behind it. A small frosted "Tap and hold" pill sits in the corner, and pressing it shows a translucent UI overlay (risk profile, plan items) on top of the photo.
  - Measured CSS for the frosted pill and overlay:
    ```css
    background: rgba(255,255,255,0.20);
    backdrop-filter: blur(10px);
    border-radius: 8px;
    ```
  - The nav "Join" button uses the same trick at almost zero opacity (`rgba(245,245,247,0.01)` + `blur(10px)`), so it reads as glass over any image.
- **Other patterns worth taking:** big proof numbers ("30+", "96%", "1 in 6"), a single testimonial with name and title, and a grid of the tests offered (MRI, VO2 max, DEXA…) treated as a menu.

### The Battery — thebatterysf.com
*Private members' club and 14-suite hotel in Jackson Square.*

- **Hero:** warm interior photo (Murano-glass bar, Art Deco tile) with a small square wordmark in the middle. Only "MENU" and "LOGIN" in the corners.
- **Voice:** written like a magazine, not a sales page: "A clubhouse for the curious… The rooms are beautiful. The people in them are the point."
- **Structure:** each space (Woolsery, Living Room, Penrose Bar, Garden) gets an editorial block with a small category label (DINING+BAR) and a big name.
- **CTA:** "Enquire about membership". It feels exclusive because you ask to join; you don't sign up.

## More sites to study

| Site | Category | What to take from it |
|---|---|---|
| [Remedy Place](https://www.remedyplace.com) | "Social wellness club" (LA, NY, Boston) | **Closest match to Founders Clinic.** Hospitality and health together: dark, moody interior hero, a glassy booking bar (location / date / experience) over the image, concierge chat button. |
| [Clinique La Prairie](https://cliniquelaprairie.com) | Swiss luxury longevity clinic | Black screen, centered serif wordmark, ALL-CAPS kicker plus italic serif headline ("At the heart of *the secret of life*"). Very high-end, very restrained. |
| [Lanserhof](https://lanserhof.com) | European medical spa | Moody architecture photo with a mixed-type headline ("*Home of* HEALTH & BEAUTY"). A soft "Start your journey" entry point next to a hard "Book now". |
| [Fountain Life](https://www.fountainlife.com) | Longevity membership (high-net-worth clients) | Clinic corridor photo plus a two-tone headline ("Live longer, *live healthier*"). Award badge in the hero and "Invest in your health" as the CTA, which talks to wealthy buyers directly. |
| [Neko Health](https://www.nekohealth.com) | Body-scan clinic (Spotify founder) | Warm, soft, Scandinavian. Big centered headline "Your health, ahead of time". The cookie banner is itself a frosted, rounded card. |
| [Function Health](https://www.functionhealth.com) | Lab testing membership | Warm blurred film-like photo, elegant serif "Check your health.", and a stat strip under the hero (160+ lab tests / Whole body / $1 per day). |
| [Superpower](https://superpower.com) | Consumer health membership | Clean black and white with a product (app) shot in the hero. A good model for showing a member dashboard. |
| [Prenuvo](https://www.prenuvo.com) | Whole-body MRI | Outcome-led copy ("See today what could happen tomorrow"). More mass-market; useful as a counter-example. |
| [Aman](https://www.aman.com) | Ultra-luxury hospitality | The benchmark for restraint: cream background, thin wordmark, full-width video, tiny caps location labels, one "Reserve" bar. |
| [Six Senses](https://www.sixsenses.com) | Wellness resorts | Close-up, tactile treatment photography and emotional serif copy ("Some places you visit. Others, you feel"). |

## Patterns across the set

1. **Photography does the selling.** Real interiors and architecture, warm or moody light, shot full-bleed. No stock "doctor with clipboard" photos and no illustrations.
2. **Glass is used sparingly, on top of photos.** Frosted panels (`backdrop-filter`) only show up where UI meets an image: nav, booking bars, the Biograph step cards. On flat color it looks cheap.
3. **Mixed-type headlines:** a sans or caps line paired with an italic serif phrase (Clinique La Prairie, Lanserhof, Fountain Life, Function).
4. **Two tiers of CTA:** a soft, exclusive entry ("Enquire", "Start your journey") next to a direct one ("Book", "Join").
5. **Proof as big numbers** (Biograph, Function) instead of walls of text.
6. **Editorial copy** (The Battery, Six Senses) separates hospitality brands from clinical ones. Founders Clinic can do both: editorial voice plus clinical proof numbers.

## Decisions

- **Positioning (decided 2026-12-07): members' club first, medicine second.** The Battery and Remedy Place set the tone (editorial voice, interiors, enquire-to-join). Biograph and Fountain Life supply the clinical proof layer: the step cards with glass overlays, big outcome numbers, and the test menu.
  - Primary references: The Battery, Remedy Place, Aman.
  - Secondary (the "how it works" and proof sections): Biograph, Clinique La Prairie.
  - Implied: the main CTA is "Enquire about membership" or "Request an introduction", not "Book now".

- **Palette: still being discussed (unlocked 2026-12-07).** Current direction: peach accents, but warmer than the Biograph-neutral version, and drawn from Bay Area nature and outdoor activity. Nothing is final.
  - Reference values measured from biograph.com: bg `#F9F9F9`, dark `#111214`, text `#27272C` / `#686873`, typeface Aeonik.
  - `design/palette-preview.html` is an early study and out of date.

## Open questions before we design

- **Photography:** do we have a physical space to shoot, or will we need generated or rendered imagery at first?
- **Conversion:** open booking, or membership by application or enquiry?
