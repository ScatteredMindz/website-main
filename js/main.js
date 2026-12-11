// Founders Clinic — page behaviour.
// Kept deliberately small: nav state, hero video, fog-clearing cards, form.

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------------
   Nav: switch from clear glass to light glass once the hero has scrolled away.
   ------------------------------------------------------------------------ */
const nav = document.querySelector("[data-nav]");
const hero = document.querySelector("[data-hero]");

// Pages with a dark opening (hero video or photo) mark it data-hero; the rest start solid.
if (nav && hero) {
  const navHeight = nav.offsetHeight;
  new IntersectionObserver(
    ([entry]) => nav.classList.toggle("nav--solid", !entry.isIntersecting),
    { rootMargin: `-${navHeight}px 0px 0px 0px` }
  ).observe(hero);
} else {
  nav?.classList.add("nav--solid");
}

/* ------------------------------------------------------------------------
   Menu: a clear dropdown. Opening it fogs the page and floats the titles.
   ------------------------------------------------------------------------ */
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuLabel = document.querySelector("[data-menu-label]");

function setMenu(open, { returnFocus = true } = {}) {
  if (!menu || !menuToggle) return;
  // Match the titles to what is behind them: light over the hero, ink elsewhere.
  menu.classList.toggle("menu--on-dark", !nav.classList.contains("nav--solid"));
  menu.classList.toggle("is-open", open);
  menu.inert = !open;
  nav.classList.toggle("is-menu-open", open);
  document.documentElement.classList.toggle("is-menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuLabel.textContent = open ? "Close" : "Menu";
  if (open) menu.querySelector(".menu__link")?.focus({ preventScroll: true });
  else if (returnFocus) menuToggle.focus({ preventScroll: true });
}

if (menu && menuToggle) {
  menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) setMenu(false);
  });
  // A click on the fog itself (not a link) closes it, as does following any link.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false, { returnFocus: false });
    else if (!event.target.closest(".menu__list, .menu__foot")) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (menu.classList.contains("is-open") && !menu.contains(event.target) && !nav.contains(event.target)) setMenu(false);
  });
}

/* ------------------------------------------------------------------------
   Hero: the title is visible from the first frame. Reduced motion stops
   the footage on its poster frame.
   ------------------------------------------------------------------------ */
const heroVideo = document.querySelector("[data-hero-video]");

if (prefersReducedMotion) {
  heroVideo?.removeAttribute("autoplay");
  heroVideo?.pause();
}

// The "Scroll" cue fades once the visitor starts, so it never shows through the intro glass.
const scrollCue = document.querySelector(".hero__scroll");
if (scrollCue) {
  const updateCue = () => scrollCue.classList.toggle("is-hidden", window.scrollY > 40);
  window.addEventListener("scroll", updateCue, { passive: true });
  updateCue();
}

/* ------------------------------------------------------------------------
   Method cards. Devices that hover use CSS :hover. Touch devices have no
   hover, so the card nearest the centre of the screen reveals itself while
   the section is in the middle of the screen; a tap reveals a card too.
   ------------------------------------------------------------------------ */
const steps = [...document.querySelectorAll("[data-step]")];
const stepsRow = document.querySelector("[data-steps]");
const canHover = window.matchMedia("(hover: hover)").matches;

function revealNearestStep() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  let nearest = null;
  let best = Infinity;
  steps.forEach((step) => {
    const r = step.getBoundingClientRect();
    // Only cards whose frame spans the middle band of the screen are candidates.
    if (r.top > window.innerHeight * 0.6 || r.bottom < window.innerHeight * 0.4) return;
    const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
    if (d < best) { best = d; nearest = step; }
  });
  steps.forEach((step) => step.classList.toggle("is-revealed", step === nearest));
}

if (steps.length && !canHover) {
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; revealNearestStep(); });
  };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  stepsRow?.addEventListener("scroll", queue, { passive: true });
  steps.forEach((step) => step.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    steps.forEach((s) => s.classList.toggle("is-revealed", s === step));
  }));
  revealNearestStep();
}

/* ------------------------------------------------------------------------
   Membership form.
   Requests go to the clinic inbox (CLINIC_INBOX), which the domain's mail
   settings forward to Dr. Raisoni's personal address.

   FORM_ENDPOINT: paste a form service URL here (Formspree, Web3Forms, etc.)
   configured to deliver to CLINIC_INBOX, and the form will post silently.
   While it's empty, the form opens the visitor's email app with the
   request pre-filled, so nothing is lost and nothing is faked.
   ------------------------------------------------------------------------ */
const CLINIC_INBOX = "sanjayraisonimd@thefounders.clinic";
const FORM_ENDPOINT = "";

const form = document.querySelector("[data-request-form]");
const status = document.querySelector("[data-form-status]");

function buildRequestText(data) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    "",
    data.note || "",
  ].join("\n");
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = form.elements.name;
  const email = form.elements.email;

  if (!name.value.trim()) {
    status.textContent = "Please add your name.";
    name.focus();
    return;
  }
  if (!email.validity.valid || !email.value.trim()) {
    status.textContent = "Please add a valid email address.";
    email.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  if (FORM_ENDPOINT) {
    status.textContent = "Sending…";
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, _subject: `Introduction request from ${data.name}` }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      form.reset();
      status.textContent = "Thank you. We'll be in touch shortly.";
    } catch {
      status.textContent = `Something went wrong. Please email ${CLINIC_INBOX} directly.`;
    }
    return;
  }

  const subject = encodeURIComponent(`Introduction request from ${data.name}`);
  const body = encodeURIComponent(buildRequestText(data));
  window.location.href = `mailto:${CLINIC_INBOX}?subject=${subject}&body=${body}`;
  status.textContent = "Your email app should open with your request ready to send.";
});
