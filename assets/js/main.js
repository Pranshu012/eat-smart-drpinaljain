/* =========================================================
   Eat Smart — site behaviour
   Central config, navigation, WhatsApp links, testimonials,
   Instagram feed, and scroll reveals.
   ========================================================= */

/* ---- 1. CONFIG — edit these in ONE place ---------------- */
const CONFIG = {
  phone: "+91 8767961248",
  whatsappNumber: "918767961248",          // digits only, with country code
  instagram: "https://www.instagram.com/eatsmart.drpinaljain/",
  instagramHandle: "@eatsmart.drpinaljain",
  // 👉 PASTE YOUR GOOGLE FORM LINK BELOW (booking + intake form).
  //    Leave as "" and the site falls back to WhatsApp-only booking.
  googleFormUrl: ""
};

/* Build a pre-filled WhatsApp deep link. */
function waUrl(message) {
  const text = message || "Hi Dr. Pinal, I'd like to book a consultation for a personalized diet plan.";
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/* ---- 2. Wire WhatsApp + config-driven links ------------- */
function wireLinks() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waUrl(el.getAttribute("data-wa")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-ig]").forEach((el) => {
    el.setAttribute("href", CONFIG.instagram);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-tel]").forEach((el) => {
    el.setAttribute("href", "tel:" + CONFIG.whatsappNumber);
  });
  document.querySelectorAll("[data-phone-text]").forEach((el) => { el.textContent = CONFIG.phone; });
  document.querySelectorAll("[data-ig-text]").forEach((el) => { el.textContent = CONFIG.instagramHandle; });

  // Google Form buttons: use the form when set, else fall back to WhatsApp.
  document.querySelectorAll("[data-form]").forEach((el) => {
    if (CONFIG.googleFormUrl) {
      el.setAttribute("href", CONFIG.googleFormUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", waUrl(el.getAttribute("data-form") || ""));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
      const fb = el.getAttribute("data-form-fallback");
      if (fb) el.textContent = fb;
    }
  });
}

/* ---- 3. Header + mobile menu ---------------------------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("mobile-menu");

  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // Mark active nav link by pathname
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.getAttribute("data-nav") === path) a.classList.add("active");
  });
}

/* ---- 4. Testimonials data ------------------------------- *
 * ⚠️  PLACEHOLDER STORIES — replace the `text`/`name` below with REAL
 *     client testimonials you have permission to publish. Keep `sample:true`
 *     on any you haven't verified yet; it shows a small "sample" tag and is
 *     easy to spot. Remove the flag once a story is real.
 * --------------------------------------------------------- */
const TESTIMONIALS = [
  { cat: "pcod",     name: "Riya", meta: "PCOD journey", text: "For the first time someone explained WHY my body was struggling instead of just handing me a diet. My cycles are more regular and I finally feel in control of my food.", sample: true },
  { cat: "weight",   name: "Sneha", meta: "Weight management", text: "No shakes, no starving — just home food planned around my routine. The weekly follow-ups kept me going on the weeks I wanted to quit.", sample: true },
  { cat: "thyroid",  name: "Meera", meta: "Thyroid support", text: "I used to think thyroid meant I could never lose weight. Dr. Pinal's plan worked with my reports, not against them. My energy is back.", sample: true },
  { cat: "diabetes", name: "Rajesh", meta: "Blood sugar", text: "Practical Indian meals my whole family eats too. My fasting numbers have steadied and I'm not scared of every meal anymore.", sample: true },
  { cat: "weight",   name: "Aarti", meta: "Sustainable weight loss", text: "What I loved most: nothing felt like a crash diet. Small changes each week that actually stuck. I don't feel deprived.", sample: true },
  { cat: "hormonal", name: "Divya", meta: "Hormonal balance", text: "The bloating and mood swings that I'd normalised for years eased once my meals were fixed. Gentle, patient guidance the whole way.", sample: true }
];

const TCATS = [
  { key: "all",      label: "All stories" },
  { key: "weight",   label: "Weight loss" },
  { key: "pcod",     label: "PCOD / PCOS" },
  { key: "thyroid",  label: "Thyroid" },
  { key: "diabetes", label: "Diabetes" },
  { key: "hormonal", label: "Hormonal balance" }
];

function quoteHTML(t) {
  const initial = t.name ? t.name.trim().charAt(0).toUpperCase() : "★";
  const sample = t.sample ? ` <span class="tag" style="background:var(--terracotta-soft);color:var(--terracotta-dark)">sample</span>` : "";
  return `
    <div class="quote">
      <span class="tag">${t.meta || ""}</span>
      <div class="qmark" aria-hidden="true">&ldquo;</div>
      <p>${t.text}</p>
      <div class="who">
        <span class="avatar" aria-hidden="true">${initial}</span>
        <div><b>${t.name}</b>${sample}</div>
      </div>
    </div>`;
}

/* Home carousel */
function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;
  const track = root.querySelector(".ttrack");
  const dotsWrap = root.querySelector(".tdots");
  track.innerHTML = TESTIMONIALS.map((t) => `<div class="tslide">${quoteHTML(t)}</div>`).join("");

  const perView = () => (window.matchMedia("(min-width: 820px)").matches ? 2 : 1);
  let index = 0;
  const pages = () => Math.max(1, TESTIMONIALS.length - perView() + 1);

  function render() {
    index = Math.max(0, Math.min(index, pages() - 1));
    const slideW = track.children[0].getBoundingClientRect().width;
    track.style.transform = `translateX(${-index * slideW}px)`;
    dotsWrap.innerHTML = Array.from({ length: pages() }, (_, i) =>
      `<button class="tdot ${i === index ? "active" : ""}" aria-label="Go to slide ${i + 1}" data-i="${i}"></button>`).join("");
  }
  root.querySelector("[data-prev]").addEventListener("click", () => { index--; render(); });
  root.querySelector("[data-next]").addEventListener("click", () => { index++; render(); });
  dotsWrap.addEventListener("click", (e) => { const b = e.target.closest(".tdot"); if (b) { index = +b.dataset.i; render(); } });
  window.addEventListener("resize", render);

  // gentle autoplay, pause on hover / reduced-motion
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;
  const play = () => { if (reduce) return; timer = setInterval(() => { index = (index + 1) % pages(); render(); }, 6000); };
  const stop = () => timer && clearInterval(timer);
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", play);
  render(); play();
}

/* Testimonials wall + filters */
function initWall() {
  const wall = document.querySelector("[data-wall]");
  const filters = document.querySelector("[data-filters]");
  if (!wall) return;
  if (filters) {
    filters.innerHTML = TCATS.map((c, i) =>
      `<button class="filter ${i === 0 ? "active" : ""}" data-cat="${c.key}">${c.label}</button>`).join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      filters.querySelectorAll(".filter").forEach((f) => f.classList.remove("active"));
      b.classList.add("active");
      draw(b.dataset.cat);
    });
  }
  function draw(cat) {
    const list = cat && cat !== "all" ? TESTIMONIALS.filter((t) => t.cat === cat) : TESTIMONIALS;
    wall.innerHTML = list.map(quoteHTML).join("") || `<p class="lead">No stories in this category yet.</p>`;
  }
  draw("all");
}

/* ---- 5. Instagram feed (curated grid → links to profile) *
 * Not scraped. Illustrative tiles that link out to the real profile.
 * Swap `emoji` for a real thumbnail later, or embed IG's official widget.
 * --------------------------------------------------------- */
const IG_POSTS = [
  { emoji: "🥗", cap: "Eat right for YOU", grad: ["#4f8f63", "#2f6b46"] },
  { emoji: "🌿", cap: "PCOD-friendly meals", grad: ["#6f9d7f", "#3f7a54"] },
  { emoji: "🍲", cap: "Home food = real results", grad: ["#cc5f34", "#b34e29"] },
  { emoji: "⚖️", cap: "No crash diets", grad: ["#e0a63c", "#c98a26"] },
  { emoji: "💧", cap: "Thyroid & energy tips", grad: ["#3f7a54", "#1e3a2b"] },
  { emoji: "🥑", cap: "Seasonal & natural", grad: ["#5c9a72", "#356c48"] }
];

function initInstagram() {
  const grid = document.querySelector("[data-ig-grid]");
  if (!grid) return;
  grid.innerHTML = IG_POSTS.map((p) => `
    <a class="ig-tile" href="${CONFIG.instagram}" target="_blank" rel="noopener"
       style="background:linear-gradient(150deg, ${p.grad[0]}, ${p.grad[1]})" aria-label="${p.cap} — view on Instagram">
      <span class="ig-body">
        <span class="ig-emoji" aria-hidden="true">${p.emoji}</span>
        <span class="ig-cap">${p.cap}</span>
      </span>
      <span class="ig-hover" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="#fff" stroke="none"/></svg>
      </span>
    </a>`).join("");
}

/* ---- 6. Scroll reveal ----------------------------------- */
function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || !els.length) { els.forEach((e) => e.classList.add("is-visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((e) => io.observe(e));
}

/* ---- 7. Boot -------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  wireLinks();
  initHeader();
  initCarousel();
  initWall();
  initInstagram();
  initReveal();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
