# Handover guide

## 1. What was built

A production-ready frontend for an India-focused loan marketplace / DSA, with 21 statically rendered pages:

| Route | Purpose |
| --- | --- |
| `/` | Homepage: 3-slide banner carousel, icon shortcuts to each loan category and tool, trust and role statement, loan categories, how it works, live EMI calculator, why choose us, resources, FAQs, final CTA |
| `/loans` | Loan discovery, grouped by audience, with a category comparison table |
| `/loans/[slug]` | Reusable data-driven loan template for the nine products: personal, business, home, loan against property, purchase of commercial property, project funding, car loan, OD/CC, machinery loan |
| `/how-it-works` | Marketplace journey, who decides what, information needed, enquiry handling |
| `/about-us` | Mission, vision, values, business model, verified-details table (placeholders) |
| `/eligibility` | Eligibility factors with direct answers and a category comparison |
| `/emi-calculator` | Full calculator with months/years toggle and year-by-year breakdown |
| `/contact-us` | Validated enquiry form; enquiries are emailed to the company inbox via `/api/enquiry` |
| `/blog`, `/blog/[slug]` | Four educational articles with key takeaways, contents, FAQs and sources |
| `/faq` | Grouped, accessible FAQ |
| `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`, `/grievance-redressal` | Legal templates pending review |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, custom 404 | Technical SEO |

## 2. Project structure

```
app/                     Routes, root layout, global styles, fonts, sitemap, robots, OG image
  styles/                tokens.css, base.css, layout.css, components.css, sections.css, motion.css
components/
  layout/                Header, SiteNav (client), Footer, Logo
  ui/                    Button, Section, Accordion (client), Breadcrumbs, Notice, Icon
  sections/              HeroCarousel (client), QuickPicker, PageBanner, TrustSection, ProcessSteps, FaqSection, CtaBanner, LegalTemplate
  loans/                 LoanCategoryCard
  blog/                  ArticleCard, ArticleBody
  calculator/            EmiCalculator (client)
  forms/                 ContactForm (client), Field
  seo/                   JsonLd
  motion/                RevealOnScroll and ScrollChrome (client): scroll animations, header shadow, back-to-top
config/site.ts           Brand, contact, registrations, colours, domain, indexing
data/                    All copy: loans, faqs, blog, pages, eligibility, legal, navigation
lib/
  content/               LoanRepository and BlogRepository (content access layer)
  enquiry/               Zod schema, submission adapter, server-side email (mail.ts)
  emi.ts, format.ts      EMI maths and Indian currency formatting
  seo.ts                 Metadata builder and JSON-LD builders
types/content.ts         Typed content models
public/images/           Banner, loan, about and blog visuals
tests/unit/              node:test unit tests
tests/a11y/              axe/structure/link runner and keyboard interaction tests
```

`app/api/enquiry/route.ts` is the only server route: it validates the enquiry again on the server, rejects spam (hidden honeypot field, 5 enquiries per 10 minutes per IP), and emails it with Nodemailer over SMTP.

Server Components are the default. Only these components ship client JavaScript: `SiteNav`, `Accordion`, `EmiCalculator`, `ContactForm`, `Field` (used inside the form), `HeroCarousel`, `RevealOnScroll` and `ScrollChrome`.

## 3. Content models

All models live in `types/content.ts`. Copy lives in `/data`, never inside JSX.

- **LoanCategory**: listing data (name, icon, audience, summary, use cases, eligibility highlights, order, `featured`, and `status`).
- **LoanDetail**: everything a loan page renders: banner, definition, overview, use cases, eligibility, document groups, process steps, rates and fees (`VerifiedFigure`), calculator preset, FAQs, related categories and articles, disclaimer, SEO and review date.
- **VerifiedFigure**: a rate or fee. Rendered **only** when `verified: true` and a `value` is set; otherwise the page shows a "set by the lender" notice.
- **BlogArticle** with `ArticleBlock` union (paragraph, heading, list, callout, formula, table), `Person` for author/reviewer, `SourceReference`.
- **FaqItem / FaqGroup**, **Banner**, **NavItem**, **FooterColumn**, **LegalPage**, **Testimonial**, **SeoMeta**.

### Adding or enabling a loan category

1. In `data/loans.ts`, set the category's `status` to `"confirmed"` (only once the business is authorised and prepared to facilitate it).
2. Add a matching `LoanDetail` entry with the same `slug`.
3. Add an illustration under `public/images/loans/`.
4. Optionally add a row to the comparison table in `data/eligibility.ts`.

A category appears publicly (header menu, footer, listing, sitemap, contact-form options) only when it is confirmed **and** has detail content. The nine products confirmed by the owner on 2026-12-14 are all live. A `LoanDetail` may omit `calculator` (as OD/CC does, since it has no fixed EMI); the page then hides the EMI section. Use `phrase` on a category when "a <name>" reads badly in a sentence.

### Testimonials

Customers write reviews on `/reviews` (`components/forms/ReviewForm.tsx`), which posts to `/api/review`. Nothing is published automatically.

- **Google Sheet (main way):** with `REVIEWS_SCRIPT_URL` and `REVIEWS_SCRIPT_TOKEN` set in Vercel, each review is saved as a row in a private Google Sheet through a small Apps Script web app, and the owner gets an email. Ticking **Approved** on a row publishes it: the homepage and `/reviews` load reviews from `/api/reviews`, which re-checks the sheet at most every 5 minutes (`export const revalidate = 300`). The pages themselves stay static (a page-level `revalidate` made a Next.js prefetch request hang). The website only ever receives public fields (rating, review, "Shown as" name, city, loan), never the mobile number or full name. Setup steps and the script: `docs/google-sheet-reviews/`. Code: `lib/review/sheet.ts`.
- **Fallback:** without those variables, reviews are emailed with the SMTP settings, with a ready-made line to paste into the `testimonials` array in `data/pages.ts`. Reviews in that file are always shown after the sheet's, and are still shown if the sheet can't be reached.

Published reviews appear on the homepage section "What our customers say" (up to 6, `components/sections/TestimonialsSection.tsx`) and on `/reviews`. Only the first name and last initial are shown. Don't edit what customers wrote, and publish critical reviews as well as positive ones, as the reviews page promises. No review structured data is added: Google does not show star ratings for reviews a business publishes about itself.

### Chat assistant

The floating chat button (`components/layout/ChatWidget.tsx`) answers from the site's own content using `lib/chat.ts` and the search index. It is rule-based: it never quotes rates or fees, never promises approval, and offers WhatsApp, call and the enquiry form when it has no answer. Nothing typed is sent or stored. Change the suggested questions in `SUGGESTIONS` and fixed replies in `lib/chat.ts`.

### Languages

The language menu above the header (`components/layout/LanguageBar.tsx`) offers English plus nine Indian languages through Google Translate. On English pages nothing is loaded from Google. Choosing a language sets Google's `googtrans` cookie and reloads the page, and a note says the English version is the official one (see the Translations section of the disclaimer, and the Cookies section of the privacy policy). The logo and the EMI calculator's figures are marked `translate="no"`. Google does not translate text added after the page loads, so `retranslate()` in `lib/translate.ts` asks it again after each chat reply and search. Containers that get new text must be named with `aria-labelledby` and a visually hidden label, not `aria-label`: Google skips new text inside an element whose `aria-label` it has translated. To change the languages, edit `LANGUAGES` in `LanguageBar.tsx`. The Google domains are allowed in the Content-Security-Policy in `next.config.ts`.

## 4. Homepage carousel and animation

**Header highlight on scroll:** on the homepage the header item for the section in view gets a filled navy pill (scroll spy in `SiteNav`); the section-to-item map is `homeSectionNav` in `data/navigation.ts`. On other pages the pill marks the current page. `aria-current="page"` always marks the real page.

**Lender strip:** `components/sections/LenderStrip.tsx` + `LenderMarquee.tsx`. Two rows scroll in opposite directions (CSS only, `--lender-duration`, default 45s), pause on hover, on keyboard focus and with the Pause button. Under reduced motion the rows are static and wrap.


**Editing the banners:** the three slides live in `heroSlides` in `data/pages.ts`. Each has a theme (`navy`, `teal` or `blue`), eyebrow, heading, description, two CTAs, three short highlight labels with icons, and an image. Text and buttons are real HTML over the slide, not baked into the picture, so they stay sharp, translatable and readable by screen readers and search engines. Keep highlights factual: no rates, approval promises, partner names or numbers that have not been verified. The carousel is built for three slides but works with any number.

**Behaviour:** slides change every 7 seconds (`--slide-duration` in `app/styles/motion.css`), with a progress bar on the active dot. Rotation pauses while the pointer is over the banner or keyboard focus is inside it, and stops for good when the visitor presses pause. Visitors whose device asks for reduced motion never get automatic rotation. Previous/next buttons, numbered dots and touch swipe are provided. Hidden slides are `inert`, so their links cannot be tabbed to.

**Site-wide motion** (`app/styles/motion.css`):

- Cards, steps, headings and other content blocks fade and rise into view as the visitor scrolls (`components/motion/RevealOnScroll.tsx`; add `data-reveal` to any element to include it, or `data-reveal-group` on a parent to stagger its children). Content already on screen never animates out, and everything is visible without JavaScript.
- Inner page banners animate in on load; cards lift, illustrations zoom gently and icons tilt on hover; primary buttons have a light sweep.
- The EMI figure gives a short highlight when it changes. The header gains a shadow once the page scrolls, and a back-to-top button shows reading progress.
- Banner illustrations have subtle built-in movement (steam, floating, growing chart bars), defined inside each SVG.

All of it is switched off when the visitor's device is set to reduce motion (Windows: Settings > Accessibility > Visual effects > Animation effects; macOS/iOS: Reduce motion; Android: Remove animations).

## 5. Changing the brand, images and metadata

**Name, wordmark, tagline, role statement, contact, registrations, grievance officer, social profiles, enquiry inbox:** `config/site.ts`. Every `null` value renders as a visible "To be confirmed" chip, so nothing unverified looks like fact.

**Colours:** `siteConfig.colors` in `config/site.ts`. They are injected as CSS custom properties on `<html>`, so changing them restyles the site. Re-run `npm run test:unit` and update the pairs in `tests/unit/contrast.test.ts` if you change text or background colours.

**Logo:** the owner's RG Capital Solution logo, traced from the owner's artwork and recoloured to the site palette (navy letters, teal gradient swoosh and growth bars): an "RG" monogram with a handshake in the R. The name beside it reads "Capital Solution" (the monogram already shows RG), with the tagline "Your Financial Growth Partner". Brand files are in `public/brand/`: `rg-capital-logo.svg` (full logo, transparent), `rg-capital-logo-dark.svg` (on navy), `rg-capital-mark.svg` / `rg-capital-mark-dark.svg` (monogram only, used by the header and footer through `components/layout/Logo.tsx`) and `rg-capital-icon.svg` (favicon, also `app/icon.svg`). The social image embeds `rg-capital-logo-dark.svg`. Text in the SVG files is outlined, so they need no font. Keep the `aria-label`.

**Font:** Manrope (SIL Open Font License, licence in `app/fonts/`), self-hosted with `next/font/local`, so builds need no network access.

**Images:** the homepage carousel and the nine loan page banners use **real photographs from Unsplash** in `public/images/photos/`, free for commercial use under the [Unsplash License](https://unsplash.com/license) (no attribution required; the photographer and source page are recorded in each image's `credit` field). Do not sell the photos unaltered or use them to imply that a pictured person endorses the business. Everything else in `public/images/` (loan card illustrations, About Us, blog) is an **original placeholder illustration** made for this project. To replace an image, add the new file (WebP/AVIF/JPEG, at least 1040px wide), then update `src`, `width`, `height` and `alt` in the data. Carousel photos are 1080 x 960 px (9:8); loan banner photos are 1040 x 845 px (16:13); keep the subject away from the edges. Loan card illustrations come from `illustration` in `data/loans.ts`. `next/image` handles responsive sizes and formats, and fixed dimensions prevent layout shift.

| Slot | File | Photo |
| --- | --- | --- |
| Carousel slide 1 | `photos/hero-planning.jpg` | Young professional at her desk |
| Carousel slide 2 | `photos/hero-home-loan.jpg` | Couple with keys among moving boxes |
| Carousel slide 3 | `photos/hero-business.jpg` | Tailor at work in his shop |
| Personal loan | `photos/personal-loan.jpg` | Hand holding 500-rupee notes |
| Home loan | `photos/home-loan.jpg` | Couple moving in, holding up the keys |
| Business loan | `photos/business-loan.jpg` | Business owner at his office desk |
| Loan against property | `photos/loan-against-property.jpg` | Handshake over a model house and keys |
| Purchase of commercial property | `photos/commercial-property-purchase.jpg` | Modern commercial building |
| Project funding | `photos/project-funding.jpg` | Engineers reviewing project plans |
| Car loan | `photos/car-loan.jpg` | New cars in a showroom |
| Overdraft / cash credit | `photos/overdraft-cash-credit.jpg` | Shop owner taking a payment |
| Machinery loan | `photos/machinery-loan.jpg` | Welder in an industrial workshop |
| About Us | `about/about-banner.svg` | Illustration (replace with a team or customer photo) |
| Blog | `blog/*.svg` | Topic illustrations (can remain illustrations) |

**Page metadata:** each page calls `buildMetadata()` from `lib/seo.ts` with a `SeoMeta` object; loan and blog SEO lives in their data entries. The domain comes from `NEXT_PUBLIC_SITE_URL`.

## 6. Future CMS integration

The presentation layer never imports `/data` for loans or articles directly. Pages call async repositories:

```ts
loanRepository.listCategories() / getCategory(slug) / getDetail(slug) / listSlugs()
blogRepository.list() / get(slug) / related(slug) / bySlugs(slugs)
```

To move to a headless CMS (Sanity, Contentful, Strapi, Payload, etc.):

1. Model the CMS types on `types/content.ts`. Map rich text to `ArticleBlock[]` (or add a renderer for the CMS's rich text in `ArticleBody`).
2. Write `cmsLoanRepository` / `cmsBlogRepository` that fetch and map to the same types, and export them as `loanRepository` / `blogRepository`.
3. Choose freshness: keep static generation and trigger `revalidatePath`/`revalidateTag` from a CMS webhook route, or set `export const revalidate = 3600` on the routes.
4. Move FAQs, page copy and legal pages the same way when editors need them; the shapes are already typed.

No component changes are needed for steps 1 to 3.

## 7. What needs a backend later

| Feature | Current behaviour | Needed |
| --- | --- | --- |
| Contact enquiries | **Emailed to the company inbox** by `/api/enquiry` once SMTP settings are added. The inbox is `enquiryInbox` in `config/site.ts`, unless `ENQUIRY_TO_EMAIL` is set. Without SMTP settings, the form says the enquiry was **not** sent and keeps the visitor's input. Nothing is stored in browser storage. | Real inbox and SMTP account from the company's email provider; optional CRM; consent logging and data-retention policy. The rate limit is per server instance; use a shared store if running several instances |
| Enquiry routing to lending partners | Not implemented | Partner integrations and the consent flow required by law and partner agreements |
| Content editing | Edit files in `/data` | CMS (see section 6) |
| Analytics | None | Add only with a consent mechanism and an updated Privacy Policy |

## 8. Brand name

The brand is **RG Capital Solution**. The name, domain and trademark availability, and the matching legal entity name for `legalEntityName`, still need to be verified before launch. Note that "Capital" must not suggest the business lends money itself: the site keeps stating that it is a loan marketplace and DSA, not a bank or NBFC.

## 9. Known limitations

- Placeholders: legal entity, CIN, GSTIN, contact details, office address, grievance officer, lending partners and leadership are all "To be confirmed".
- Loan categories: the nine products were confirmed by the owner on 2026-12-14. Lending-partner arrangements for each still need to be in place.
- Lender logo strip (homepage, `data/lenders.ts`): placeholder text wordmarks for 18 Indian banks and NBFCs. Bank names and logos are trademarks: before launch keep only lenders the business actually works with, get each one's written permission and official logo files (put them in `public/images/lenders/` and set `logo`), then set `lendersConfirmed = true` to remove the trademark notice under the logos.
- Interest rates and fees: deliberately not shown anywhere until verified.
- Images: original illustrations, not photography (see section 5).
- Blog: four articles credited to the editorial team. No named author or reviewer is shown until genuine people are confirmed. Source links point to official home or index pages and should be checked and, ideally, deepened to the exact circular or page before publication.
- Legal pages are templates and must be reviewed by a qualified professional.
- Content is English only.
- The homepage Lighthouse performance score was 83 on simulated mobile locally (87 before the carousel), mainly total blocking time from hydrating the carousel, calculator and navigation; other pages scored 96 to 100. Re-measure on the real deployment.

## 10. Launch checklist

- [ ] Fill every `null` in `config/site.ts` with verified information
- [ ] Confirm launch loan categories in `data/loans.ts`
- [ ] Confirm the company's regulatory position (DSA/LSP arrangements with each regulated entity under RBI directions, including the Digital Lending Directions, 2025 if any lending function is performed digitally) and publish the details and partner names the arrangements require
- [ ] Legal review of the four legal pages, including DPDP Act obligations
- [ ] Replace the remaining placeholder illustrations (loan cards, About Us, blog) with photography if wanted; banners already use Unsplash photos
- [ ] Set the real company inbox (`ENQUIRY_TO_EMAIL` or `enquiryInbox`), `ENQUIRY_FROM_EMAIL` and SMTP settings on production; send a test enquiry from the live site
- [ ] Configure SPF/DKIM for the sender domain so enquiry emails are not marked as spam
- [ ] Check that `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING` are unset, or set to the live domain and `true`, on production
- [ ] Run `npm run check`, `test:a11y`, `test:interactions`; complete the manual checks in `docs/ACCESSIBILITY.md`
- [ ] Validate structured data, submit the sitemap, run PageSpeed Insights on the live URL
