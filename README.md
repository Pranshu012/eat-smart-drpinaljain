# Eat Smart — Dr. Pinal Jain

A fast, mobile-first, conversion-focused website for **Eat Smart**, the personalized
nutrition & naturopathy practice of **Dr. Pinal Jain (BHMS, Dietetics & Nutrition, Naturopathy)**.

Built as a plain static site (HTML + CSS + vanilla JS) — **no build step, no dependencies.**
It hosts anywhere: Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any web host.

---

## Pages
| File | Page |
|------|------|
| `index.html` | Home |
| `about.html` | About & Contact |
| `services.html` | Services & Pricing (₹7,500 / 3-month program) |
| `learn.html` | Learn / Resources (tips, recipes, workouts) |
| `bmi.html` | BMI calculator + Case-History lead magnet |
| `testimonials.html` | Testimonial wall, filterable by condition |
| `book.html` | Booking flow (WhatsApp + Google Form) |

Shared assets: `assets/css/styles.css`, `assets/js/main.js`, `assets/js/bmi.js`, `assets/img/*`.

---

## ⚙️ 3 things to set before you go live

### 1. Your Google Form link  ← you said you'd paste this
Open **`assets/js/main.js`** and paste your form URL into `CONFIG.googleFormUrl`:

```js
const CONFIG = {
  ...
  googleFormUrl: "https://forms.gle/XXXXXXXX"   // ← paste here
};
```
Every "Fill the booking form" button then points to it automatically.
If you leave it empty (`""`), those buttons fall back to WhatsApp — nothing breaks.

### 2. Real testimonials (currently placeholders)
The stories on the site are **sample text** (each shows a small "sample" tag).
Edit the `TESTIMONIALS` array in **`assets/js/main.js`** with real, permission-given
client words. Set `sample: false` (or delete the `sample` line) once a story is real.
**Please don't publish invented client results.**

### 3. Your real domain (for SEO)
The meta tags, `sitemap.xml` and `robots.txt` use a placeholder domain
`https://www.eatsmartdrpinal.in`. Find & replace it with your real domain across all files.

---

## 📸 Adding real photos (from Instagram or a shoot)
The hero and About page use tasteful illustrated placeholders where a photo of
Dr. Pinal should go — look for `<!-- PHOTO SLOT ... -->` in `index.html` and `about.html`.

To use a real photo, replace the `<svg class="doctor-illus">…</svg>` block with:
```html
<img src="assets/img/dr-pinal.jpg" alt="Dr. Pinal Jain" style="width:100%;height:100%;object-fit:cover" />
```
Drop the image file into `assets/img/`. Optimise it first (aim for < 300 KB, ~1000px wide).

**Instagram feed:** the strip on the home page is a curated grid that links to
`@eatsmart.drpinaljain` (Instagram media can't be hotlinked reliably). To use real
posts, either (a) swap the `emoji`/gradient tiles in `IG_POSTS` (`assets/js/main.js`)
for `<img>` thumbnails you save into `assets/img/`, or (b) paste Instagram's official
embed code. Please don't scrape media without permission.

---

## ✍️ Adding a new "Learn" article later
Two options:
1. **Quick:** copy one `<article class="post-card">…</article>` block in `learn.html`,
   edit the kicker/title/text, and point the link where you want.
2. **Markdown-driven:** if you later move to a static-site generator (Astro, Eleventy,
   Hugo), the card markup maps cleanly to a post template.

---

## 🔧 Change contact details in one place
All phone/WhatsApp/Instagram values live in `CONFIG` at the top of `assets/js/main.js`:
```js
phone: "+91 8767961248",
whatsappNumber: "918767961248",   // digits only, country code, no +
instagram: "https://www.instagram.com/eatsmart.drpinaljain/",
```

---

## ▶️ Preview locally
```bash
cd "PinalDi Website"
python3 -m http.server 4173
# open http://localhost:4173
```

## 🚀 Deploy
Drag the whole folder into **Netlify Drop** (netlify.com/drop), or push to GitHub and
connect **Vercel / Cloudflare Pages / GitHub Pages**. No build command needed —
it's a static site. Set the publish directory to the project root.

---

## Notes
- **Conversion & psychology** applied: social proof surfaced early and repeated,
  credentials by the hero, the BMI tool as a low-friction lead magnet, one primary CTA
  (Book → WhatsApp) + one secondary (Check BMI), reassurance-based (not fear-based) copy,
  condition-specific sections, and warm terracotta CTAs that pop against the green palette.
- **Accessibility:** semantic landmarks, skip link, keyboard-navigable menu & forms,
  focus rings, `prefers-reduced-motion` support, alt text.
- **SEO:** per-page titles/descriptions, Open Graph tags, JSON-LD structured data
  (MedicalBusiness / Physician / Service+Offer), sitemap and robots.
- Fonts load from Google Fonts (Nunito + Inter). To go fully offline, self-host them.
- A note on the pages reminds visitors that nutrition guidance supports, and doesn't
  replace, their treating doctor's advice — keep this.
