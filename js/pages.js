/* ==========================================================================
   Founders Clinic — inner pages
   Scroll reveals, the cycling test pill, the test wheel, the areas row,
   the full test list and the letter's moving lines.
   ========================================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------------
   Reveal on scroll. Without the script (or with reduced motion) everything
   is simply visible, because the hidden state needs the js-reveal class.
   ------------------------------------------------------------------------ */
const reveals = document.querySelectorAll(".reveal");
if (reveals.length && !reduceMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

/* ------------------------------------------------------------------------
   Pills that cycle through test names on a photo.
   ------------------------------------------------------------------------ */
document.querySelectorAll("[data-cycle]").forEach((list) => {
  const items = [...list.children];
  if (items.length < 2) return;
  let current = 0;
  // The pill hugs whichever name is showing.
  const fit = () => { list.style.width = `${items[current].scrollWidth}px`; };
  items[0].classList.add("is-current");
  fit();
  if (reduceMotion) return;
  setInterval(() => {
    if (document.hidden) return;
    const leaving = items[current];
    leaving.classList.remove("is-current");
    leaving.classList.add("is-leaving");
    setTimeout(() => leaving.classList.remove("is-leaving"), 700);
    current = (current + 1) % items.length;
    items[current].classList.add("is-current");
    fit();
  }, 2400);
});

/* ------------------------------------------------------------------------
   The test wheel. Names sit on an arc; the one in focus is shown large.
   It moves on its own while on screen. Choosing a name moves straight to it.
   ------------------------------------------------------------------------ */
const wheel = document.querySelector("[data-wheel]");
if (wheel) {
  const arc = wheel.querySelector(".wheel__arc");
  const items = [...wheel.querySelectorAll(".wheel__item")];
  const stage = wheel.querySelector(".wheel__stage");
  const caption = {
    group: wheel.querySelector("[data-wheel-group]"),
    name: wheel.querySelector("[data-wheel-name]"),
    text: wheel.querySelector("[data-wheel-text]"),
    count: wheel.querySelector("[data-wheel-count]"),
    box: wheel.querySelector(".wheel__caption"),
  };
  const n = items.length;
  const ADVANCE_MS = 3200;

  // One photo layer per test, so changes crossfade.
  const photos = items.map((item) => {
    const layer = document.createElement("div");
    layer.className = "wheel__photo";
    // A url() inside a custom property resolves against the stylesheet (css/), hence "../".
    layer.style.setProperty("--img", `url("../${item.dataset.img}")`);
    stage.insertBefore(layer, caption.box);
    return layer;
  });

  let active = 0;
  let timer = null;
  let onScreen = false;

  function layout() {
    const narrow = arc.clientWidth < 420;
    const R = arc.clientHeight * (narrow ? 0.95 : 0.78);
    const step = narrow ? 40 : 48;
    arc.style.setProperty("--arc-r", `${R}px`);

    items.forEach((item, i) => {
      let k = (((i - active) % n) + n) % n;
      if (k > n / 2) k -= n;
      const y = k * step;
      const angle = Math.asin(Math.max(-1, Math.min(1, y / R)));
      const x = -(R - R * Math.cos(angle));
      item.style.setProperty("--x", `${x.toFixed(1)}px`);
      item.style.setProperty("--y", `${y}px`);
      item.style.setProperty("--rot", `${((angle * 180) / Math.PI).toFixed(2)}deg`);
      item.style.setProperty("--o", Math.abs(k) > 5 ? 0 : Math.max(0, 1 - Math.abs(k) * 0.17).toFixed(2));
      item.style.setProperty("--sc", k === 0 ? 1 : 0.92);
      item.classList.toggle("is-active", k === 0);
      item.setAttribute("aria-pressed", k === 0 ? "true" : "false");
    });
  }

  function show(index) {
    active = (index + n) % n;
    const item = items[active];
    layout();
    photos.forEach((p, i) => p.classList.toggle("is-current", i === active));
    stage.style.setProperty("--tone", getComputedStyle(item).getPropertyValue("--tone"));
    caption.group.textContent = item.dataset.label;
    caption.name.textContent = item.dataset.name;
    caption.text.textContent = item.dataset.text;
    caption.count.textContent = `${String(active + 1).padStart(2, "0")} / ${n}`;
  }

  function schedule() {
    clearTimeout(timer);
    if (reduceMotion || !onScreen) return;
    timer = setTimeout(() => {
      if (!document.hidden) show(active + 1);
      schedule();
    }, ADVANCE_MS);
  }

  items.forEach((item, i) => {
    item.addEventListener("click", () => {
      show(i);
      schedule();
    });
  });

  wheel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    show(active + (event.key === "ArrowDown" ? 1 : -1));
    items[active].focus({ preventScroll: true });
    schedule();
  });

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    schedule();
  }, { threshold: 0.35 }).observe(wheel);

  window.addEventListener("resize", layout);
  show(0);
}

/* ------------------------------------------------------------------------
   Areas row: the buttons scroll the row and switch off at either end.
   ------------------------------------------------------------------------ */
document.querySelectorAll("[data-areas]").forEach((root) => {
  const track = root.querySelector(".areas__track");
  const cards = [...track.querySelectorAll(".area")];
  const [prev, next] = root.querySelectorAll(".areas__controls button");
  const by = () => (cards[1]?.getBoundingClientRect().width || 300) + 16;
  const update = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  prev.addEventListener("click", () => track.scrollBy({ left: -by(), behavior: reduceMotion ? "auto" : "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: by(), behavior: reduceMotion ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});

/* ------------------------------------------------------------------------
   Every test: open and close the full list.
   ------------------------------------------------------------------------ */
document.querySelectorAll("[data-test-grid]").forEach((wrap) => {
  const button = wrap.querySelector("button");
  const label = button.textContent;
  button.addEventListener("click", () => {
    const open = wrap.classList.toggle("is-collapsed") === false;
    button.textContent = open ? "Show fewer" : label;
    button.setAttribute("aria-expanded", String(open));
  });
});


/* ------------------------------------------------------------------------
   The membership card tilts toward the pointer. Only with a mouse or
   trackpad, and not with reduced motion. The card eases toward where the
   pointer is, so it moves like a heavy object rather than snapping.
   ------------------------------------------------------------------------ */
document.querySelectorAll("[data-tilt]").forEach((card) => {
  if (reduceMotion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const target = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let frame = 0;

  const step = () => {
    now.x += (target.x - now.x) * 0.1;
    now.y += (target.y - now.y) * 0.1;
    card.style.setProperty("--tx", now.x.toFixed(3));
    card.style.setProperty("--ty", now.y.toFixed(3));
    card.style.setProperty("--mx", `${((now.x + 1) * 50).toFixed(1)}%`);
    card.style.setProperty("--my", `${((-now.y + 1) * 50).toFixed(1)}%`);
    const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002;
    frame = moving ? requestAnimationFrame(step) : 0;
  };
  const kick = () => { if (!frame) frame = requestAnimationFrame(step); };

  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();
    target.x = ((event.clientX - box.left) / box.width) * 2 - 1;
    target.y = -(((event.clientY - box.top) / box.height) * 2 - 1);
    card.classList.add("is-tilting");
    kick();
  });
  card.addEventListener("pointerleave", () => {
    target.x = 0;
    target.y = 0;
    card.classList.remove("is-tilting");
    kick();
  });
});
