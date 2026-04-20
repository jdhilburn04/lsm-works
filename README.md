# LSM.works — Redesigned Website

A high-performance Next.js website for LSM, a Nashville & Las Vegas advertising agency specializing in growth marketing for franchise brands.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Outfit + Inter + JetBrains Mono (via next/font/google)
- **SEO:** Per-page metadata, JSON-LD LocalBusiness, Open Graph

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, SEO, JSON-LD)
│   ├── page.tsx            # Homepage (10 sections)
│   ├── services/           # Services page
│   ├── case-studies/       # Case studies index + [slug] detail
│   ├── method/             # The LSM Growth Loop
│   ├── about/              # Team & story
│   ├── insights/           # Blog index + [slug] detail
│   ├── book-a-call/        # Conversion page
│   └── globals.css         # Design system tokens
├── components/
│   ├── layout/             # Header, Footer, FloatingMobileCTA
│   └── sections/           # All homepage sections
├── content/
│   └── data.ts             # ⬅️ ALL SITE COPY LIVES HERE
└── lib/
    └── utils.ts            # Tailwind merge utility
public/
└── templates/
    └── review-request.html # Post-project review email template
```

## Editing Content

**All site copy is in one file:** `src/content/data.ts`

You never need to touch React components to update copy, metrics, team bios, testimonials, or blog posts. Just edit the data file.

---

## ⚠️ What to Fill In (Placeholder Checklist)

Every item below is marked with `{{PLACEHOLDER}}` in the codebase. Search for `{{PLACEHOLDER` to find them all.

### Critical (Must Fill Before Launch)

| # | Item | File | Current Value |
|---|------|------|---------------|
| 1 | **Email address** | `data.ts` → `siteConfig.email` | `{{PLACEHOLDER_EMAIL}}` |
| 2 | **Calendly/Cal.com URL** | `data.ts` → `siteConfig.calendlyUrl` | `{{PLACEHOLDER_CALENDLY_URL}}` |
| 3 | **Google Review URL** | `data.ts` → `siteConfig.googleReviewUrl` | `{{PLACEHOLDER_GOOGLE_REVIEW_URL}}` |
| 4 | **Google Review Count** | `data.ts` → `siteConfig.googleReviewCount` | `{{PLACEHOLDER_REVIEW_COUNT}}` |

### Testimonial Attribution

| # | Quote | Fields to Fill |
|---|-------|---------------|
| 5 | "Centers that have opted into running digital ads..." | `name`, `title`, `company`, `metric` |
| 6 | "LSM has gone above and beyond..." | `name`, `title`, `company`, `metric` |
| 7 | "Working with LSM has been a relief..." | `name`, `title`, `company`, `metric` |
| 8 | "Since working with LSM, we've seen more leads..." | `name`, `title`, `company`, `metric` |
| 9 | "The team at LSM transformed our franchise marketing..." | `name`, `title`, `company`, `metric` |

### Case Study Metrics (Missing)

| # | Client | Fields to Fill |
|---|--------|---------------|
| 10 | Five Star Painting | 2 additional metrics |
| 11 | Ellie Mental Health | All 3 metrics |
| 12 | Senior Helpers | 2 additional metrics |
| 13 | Molly Maid | All 3 metrics |
| 14 | Buff City Soap | All 3 metrics |
| 15 | The Beverly Theater | All 3 metrics |
| 16 | City of Las Vegas | All 3 metrics |
| 17 | [solidcore] | All 3 metrics |
| 18 | UFC Apex | All 3 metrics |

### Trust Badges

| # | Item | Notes |
|---|------|-------|
| 19 | Google Partner badge image | Replace placeholder in Trust Badges section |
| 20 | Meta Business Partner badge image | Replace placeholder |
| 21 | BBB Accredited badge image | Replace placeholder |

### Review Request Email Template

| # | Item | Location |
|---|------|----------|
| 22 | `{{CLIENT_NAME}}` | `public/templates/review-request.html` |
| 23 | `{{PROJECT_NAME}}` | `public/templates/review-request.html` |
| 24 | `{{GOOGLE_REVIEW_URL}}` | `public/templates/review-request.html` |
| 25 | `{{LSM_EMAIL}}` | `public/templates/review-request.html` |
| 26 | `{{UNSUBSCRIBE_URL}}` | `public/templates/review-request.html` |

### Comparison Table (Confirm Claims)

Items marked `needsConfirm: true` in `data.ts` → `comparisonTable.rows`:
- $0 setup fees
- Month-to-month flexibility
- Launch in under 30 days

---

## Migration Notes

### Content Carried Over from lsm.works

- ✅ All 6 service descriptions (adapted for outcome-focused copy)
- ✅ All 11 client case studies (Mr. Rooter, European Wax Center, etc.)
- ✅ All 4 testimonial quotes (need attribution)
- ✅ Company origin story and founding narrative
- ✅ Leadership team (Trevor Emerson, Jason Trautwein, Justin Harris)
- ✅ Contact info (phone, addresses, social links)
- ✅ Real case study metrics (Mr. Rooter: +27%/+79%/+50%, European Wax Center: +133%/-40% CPL/+$5,038)
- ✅ Five Star Painting +300% visibility, Senior Helpers +186% leads

### Content Replaced or Added

- 🔄 "Contact Us" CTA → "Book a Free 30-Min Growth Audit" (multi-step form)
- 🆕 "The LSM Growth Loop" methodology (Audit → Build → Launch → Scale)
- 🆕 "LSM vs. Everyone Else" comparison table
- 🆕 Promise bar (30-day launch, month-to-month, 24hr response)
- 🆕 Google Reviews section with Leave a Review CTA
- 🆕 Post-project review request email template
- 🆕 Blog section with 3 seeded articles
- 🆕 Trust badges section (placeholder-ready)
- 🆕 Client logo marquee
- 🆕 Floating mobile CTA (Call + Book)

### Content Flagged for Your Input

- ⚠️ Niche statement assumes "franchise brands & multi-location businesses"
- ⚠️ Testimonials have no attribution (anonymous on current site)
- ⚠️ Several case studies missing hard metrics
- ⚠️ Trust badges are placeholders (confirm certifications)
- ⚠️ Stats (20+ industries, 19 years, 200+ clients) are estimated
