# SÉLIN Dental Aesthetics — Website

Bilingual (English / العربية) Node.js website for **SÉLIN Dental Aesthetics** — Dr. Walid Zaki & Dr. Mohammed Khaled.

Express + EJS (server-rendered for SEO), GSAP + Lenis motion, zero build step.

## Highlights

- **Lunar brand system** from the 2026 brand guidelines: Deep Lunar, Twilight Stone, Pearl Ash, Champagne Moon (used sparingly), Smoke, Evening Clay, Lunar Dust.
- **Cinematic home page**: moon-phase preloader, star field, the promo film in an arch that expands to full screen on scroll, cursor-following treatment previews, horizontal clinic tour, word-by-word manifesto.
- **Real before / after cases** with drag sliders.
- **Real clinic imagery only**: every clinic, reception and suite photo is a frame cut from the promo film.
- **Booking form** → saved to `bookings.ndjson` (see *Bookings* below) and optionally e-mailed (SMTP). WhatsApp button when a number is configured.
- **Journal (blog)** in English and Arabic, with a direct-answer box, table of contents, key takeaways, FAQs, author box and share links.

## SEO and GEO (AI search)

- Server-rendered HTML in `/` (English) and `/ar` (Arabic, RTL), with `hreflang` en / ar / x-default.
- One connected **schema.org graph** per page: `Dentist` + `MedicalClinic` + `LocalBusiness`, `Person` + `ProfilePage` for each doctor (`/doctors/<slug>`), `MedicalProcedure` for each treatment, `FAQPage`, `BlogPosting` + `MedicalWebPage`, `BreadcrumbList`, `WebSite` and `ReserveAction`.
- `/sitemap.xml`: both languages, hreflang alternates, image sitemap, `lastmod`.
- `/robots.txt` explicitly welcomes AI crawlers: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others.
- `/llms.txt` and `/llms-full.txt`: clean factual briefs for ChatGPT, Claude, Perplexity and Gemini.
- Every article opens with a 2–4 sentence direct answer, written for featured snippets and AI citations.
- `/dentist-new-cairo` (+ `/ar`): the local landing page.
- **IndexNow** (`src/indexnow.js`): when a new version goes live on Hostinger, changed URLs are sent to Bing automatically. Google does not use IndexNow; use Search Console.
- Search Console / Bing verification: set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`.
- When non-article pages really change, update `CONTENT_UPDATED` in `server.js` (sitemap `lastmod`).
- Canonical URLs, www → main domain and trailing-slash 301s, Open Graph and Twitter cards, and a `speakable` spec.

### ★ Google star ratings — please read

Stars next to your clinic in Google Search and Maps come from your **Google Business Profile** reviews. Google does not show stars that a business publishes about itself on its own website. To get stars:

1. Claim or verify your Google Business Profile and collect reviews. Use `GOOGLE_REVIEW_URL` for the "Review us" button.
2. Put your **real** current rating and review count in `GOOGLE_RATING` / `GOOGLE_RATING_COUNT`. The site then shows a rating badge. It is deliberately not in the structured data.
3. Add real patient reviews (with permission) in `src/content.js → reviews`. Never invent reviews.

## Run locally

```bash
npm install
npm start            # http://localhost:3000
```

## Deploy on Hostinger (Node.js Web App from GitHub)

1. hPanel → **Websites → Add website → Node.js Apps → Import Git repository**, then connect GitHub and pick this repo and branch.
2. Build settings: **Framework**: Express (or "Other"). **Node version**: 20 or 22. **Install**: `npm install`. **Start command**: `npm start`. **Entry file**: `server.js`.
3. **Environment variables**: copy what you need from `.env.example`. Set at least `NODE_ENV=production` and `SITE_URL`.
4. Connect your domain, then submit `https://YOURDOMAIN/sitemap.xml` in Google Search Console.

### Bookings

On Hostinger, requests are saved to `domains/<domain>/selin-data/bookings.ndjson`: outside `public_html` and kept across deploys (locally: `data/bookings.ndjson`). Override with `DATA_DIR`. Nobody is notified unless the SMTP variables are set, so set them.

## Editing content

| What | Where |
|---|---|
| Phone, WhatsApp, address, hours, Instagram, Google rating | `src/config.js` (or environment variables) |
| Treatments, doctors, cases, FAQ, clinic tour, reviews | `src/content.js` |
| Blog articles (EN + AR) | `src/blog.js`, `src/guides.js` |
| Extra treatment questions | `src/treatment-faq.js` |
| New Cairo page | `src/local.js` |
| Interface text (EN + AR) | `src/i18n.js` |
| Styles / animation | `public/css/main.css`, `public/js/main.js` |

### Adding real before / after cases

1. Put matching photos in `public/media/cases/`, e.g. `case-01-before.jpg` and `case-01-after.jpg`. Use the same size and framing, ideally 4:3.
2. In `src/content.js → cases`, set `before: '/media/cases/case-01-before.jpg'`, `after: '/media/cases/case-01-after.jpg'` and remove `sim`.

The site shows **real SÉLIN cases**: 4 full-face before/after pairs (Cases gallery only) and 9 smile / close-up pairs. The homepage shows only *after* portraits (`public/media/smiles/`, picked up automatically) and smile close-ups. No names or metadata. Make sure every patient has consented to their photos being published.

### Doctor portraits

Add `public/media/doctors/walid-zaki.jpg` (portrait, 4:5) and set `photo: '/media/doctors/walid-zaki.jpg'` in `src/content.js`. Do the same for Dr. Mohammed Khaled.

## Media

- `public/media/selin-promo.mp4`: the promo film, re-encoded for web (1080p, faststart).
- `public/media/selin-promo-720.mp4`: muted loop used in the hero and the scroll film.
- `public/media/tour/*.jpg`: clinic frames cut from the promo.
- `public/media/doctors/*`: portraits of Dr. Walid Zaki and Dr. Mohammed Khaled (retouched from their own photos, with a clean studio backdrop).
- `public/img/logo-light.svg`, `logo-dark.svg`, `wordmark.svg`, `logomark.svg`, `mark.svg` (favicon): the official SÉLIN logo, vectorised from the brand guidelines.
