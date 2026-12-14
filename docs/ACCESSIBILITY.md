# Accessibility and GIGW 3.0 review

Target: WCAG 2.1 Level AA as the technical benchmark, with GIGW 3.0 as a reference framework. This document records what was implemented and tested. It is **not** a claim of GIGW certification or full WCAG conformance; that requires a formal audit with manual assistive-technology testing.

## 1. GIGW 3.0 applicability

GIGW 3.0 (Guidelines for Indian Government Websites and Apps, published by the National Informatics Centre with inputs from CERT-In and STQC) is written for **government** websites and apps. It adopts WCAG 2.1 AA for accessibility and adds checkpoints on quality, security and lifecycle management.

The official site (guidelines.india.gov.in) could not be reached from the build environment, so this review is based on the published structure of GIGW 3.0 and secondary summaries. Please re-check the current official text before relying on it.

| GIGW area | Applies to this private marketplace? | Status |
| --- | --- | --- |
| Accessibility (WCAG 2.1 AA) | Not mandated by GIGW for a private company, but good practice; Indian disability-rights law (RPwD Act, 2016) and lender or partner requirements may also apply | Implemented and tested (sections 2 and 3) |
| Quality: responsive, mobile-first, clear navigation, plain language, up-to-date content, dates shown | Good practice, adopted | Implemented: mobile-first layout, breadcrumbs, "last updated/reviewed" dates on loan, article and legal pages |
| Bilingual / multilingual content | Mandatory for government sites, optional here | Not implemented (English only). The content model supports adding Hindi or regional versions later |
| Security: HTTPS, secure coding, OWASP-aligned practices | Good practice, adopted where relevant to a static frontend | Security headers set (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`). HTTPS and a Content-Security-Policy are deployment tasks. A security audit is recommended once a backend exists |
| Lifecycle: documentation, version control, periodic audits | Good practice | README, handover docs and automated tests provided. Schedule periodic audits after launch |
| Government-specific items (national emblem, "Government of India" identity, website policies such as hyperlinking/copyright in the government format, STQC certification) | **Do not apply**; using government identity would be misleading for a private company | Not implemented, deliberately |

## 2. What was implemented

**Semantics and structure:** `header`, `nav` (named: Main, Footer, Breadcrumb, On this page), `main`, `section` with `aria-labelledby`, `article`, `aside`, `footer`. One `h1` per page and no skipped heading levels (verified automatically). Unique, descriptive page titles. Breadcrumbs on every inner page. `lang="en-IN"`.

**Keyboard:** skip-to-main-content link (first Tab stop). All controls are native buttons, links, inputs and radios. The Loans menu is a disclosure button: Enter/Space opens, Escape closes and returns focus, focus leaving the menu closes it. The mobile menu closes on Escape and on navigation. Visible focus indicators everywhere (3px outline; white on dark backgrounds). No keyboard traps.

**Screen readers:** decorative icons are `aria-hidden`; icon-only affordances have text. Form fields have persistent labels, hints and errors connected with `aria-describedby`, plus `aria-invalid`. On submit errors, a focused error summary links to each field. Form status messages use `role="status"`/`role="alert"` and receive focus. Calculator results are announced through a polite live region after the user pauses typing, using spoken currency ("11,122 rupees"). Sliders have `aria-valuetext`. Data tables use `caption`, `th scope`, and scrollable regions are focusable and labelled.

**Visual:** colour contrast checked by unit tests for every text/background pair in use (section 4). The brief's palette needed two adjustments: secondary text `#64748B` became `#5B6B80` (it was 4.41:1 on `#EEF3F8`), and teal text/buttons use `#0B7A6B` because `#0F9D8A` is only 3.38:1 on white (teal is kept for graphics and large accents). Form borders use `#76879C` for ≥3:1 non-text contrast. Information is never conveyed by colour alone (errors have text and an icon; the principal/interest bar has a text legend with percentages). Layouts use `clamp()` typography and no fixed-height text containers, so 200% zoom and text resizing reflow. Touch targets are at least 44px. A Windows High Contrast (`forced-colors`) fallback is included.

**Motion:** the homepage carousel follows the WAI-ARIA APG carousel pattern: a pause/play button comes first in its tab order, slides are labelled groups ("1 of 3"), hidden slides are `inert` and `aria-hidden`, and changes are announced politely only when rotation is stopped. Automatic rotation (every 7 seconds) pauses on hover and keyboard focus, stops permanently on pause (WCAG 2.2.2), and never starts when the device requests reduced motion. Scroll-reveal, hover and ambient animations are all disabled under `prefers-reduced-motion`, and scroll-reveal content is visible without JavaScript; content already on screen never animates out. Nothing flashes more than three times per second. No video.

## 3. Test results (12 October 2026, local production build)

| Check | Tool | Result |
| --- | --- | --- |
| Automated WCAG 2.0/2.1 A and AA plus best-practice rules on all 21 sitemap pages, and on each carousel slide with motion enabled | axe-core 4.13 via `@axe-core/playwright` (`npm run test:a11y`), re-run 14 October 2026 | **0 violations** on all 21 pages and all 3 slides. Two "landmark-unique" findings from the first run (duplicate landmark names on `/loans` and `/grievance-redressal`) were fixed |
| One `h1`, heading order, canonical, meta description, skip link, landmarks, image alt, JSON-LD parses | Custom checks in the same runner | Pass on all pages |
| Horizontal overflow at 320, 390, 768 and 1280px | Same runner | None. A header overflow at 320 to 390px was found and fixed |
| Internal links | Same runner (26 unique links) | All return 200; unknown URLs return a real 404 status |
| Keyboard and behaviour: skip link, Loans menu, mobile menu, accordion, calculator (including zero interest and invalid input), contact form errors, honest "not sent" state, no browser storage, carousel controls/inert slides/pause/auto-advance, no rotation under reduced motion, scroll reveal and back-to-top | Playwright (`npm run test:interactions`) | 10 of 10 pass |
| Contact form email delivery, success message with reference, server-side validation, spam honeypot, rate limit, mail-server failure | `npm run test:email` against a local SMTP sink (14 October 2026) | 7 of 7 pass |
| Colour contrast for 31 pairs, including each carousel slide background | `tests/unit/contrast.test.ts` | All pass |
| Lighthouse accessibility (simulated mobile) | Lighthouse 12: `/`, `/loans/home-loan`, `/emi-calculator`, `/contact-us` | 100 on each |

Lighthouse (local, simulated mobile, before deployment) also reported: Performance 83 (home, with the carousel; 87 before), 100 (home loan), 97 (EMI calculator), 96 (contact); Best Practices 100; CLS 0 on all four. SEO scored 66 to 69 **only** because indexing is intentionally blocked outside production (`is-crawlable`); every other SEO audit passed. Re-run on the live URL; local results are not a substitute.

## 4. Manual checks still required

Automated tools catch only part of WCAG. Before launch, a person should:

- [ ] Turn on the operating system's reduce-motion setting and confirm the carousel stays still and nothing animates
- [ ] Navigate every page with keyboard only (Tab, Shift+Tab, Enter, Space, Escape, arrow keys on sliders and radios)
- [ ] Test with NVDA + Firefox or Chrome on Windows, VoiceOver + Safari on macOS and iOS, and TalkBack on Android: headings list, landmarks, form errors, calculator announcements
- [ ] Zoom to 200% and 400% (reflow at 320 CSS px) and increase text spacing
- [ ] Check real photography (once added) for meaningful alt text and contrast of any overlaid text
- [ ] Validate HTML with the W3C Nu validator on the deployed site
- [ ] Repeat the axe and Lighthouse runs on the production URL
- [ ] Record findings, owners and fix dates in this file
