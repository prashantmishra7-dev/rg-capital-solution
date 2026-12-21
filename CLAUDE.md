# RG Capital Solution website

Marketing website for **RG Capital Solution**, an India-focused loan marketplace / DSA (direct selling agent). Owner: Kirti. Live site deployed on Vercel from this folder.

## Stack
- Next.js 16.4 (App Router, Turbopack), React 19, TypeScript strict
- Plain global CSS with design tokens (no Tailwind): `app/styles/*.css`
- lucide-react icons, React Hook Form + Zod 4, self-hosted Manrope font
- Contact form emails via `/api/enquiry` (Nodemailer SMTP)

## Commands (Windows PowerShell: use `npm.cmd`)
- `npm.cmd run dev` – local dev server (http://localhost:3000)
- `npm.cmd run build` – production build; **run before every deploy**, Vercel fails on any TypeScript error
- `npm.cmd run check` – lint + typecheck + unit tests
- If `next build` ends with a Next.js "security upgrade" notice and exit 1 after compiling, run it again.

## Where things live
- `config/site.ts` – **all company details**: name, tagline, email, `contact.phones` (string array, each rendered as a `tel:` link), address, hours, legal name, registrations, grievance officer, colours.
  - Keep the `grievanceOfficer` block in both the interface and the object, even if unused: Footer and LegalTemplate depend on it.
- `data/loans.ts` – the nine loan products and their content (order: personal, business, home, loan against property, purchase of commercial property, project funding, car, OD/CC, machinery). OD/CC page has no EMI calculator.
- `data/navigation.ts` – header and footer links.
- `data/lenders.ts` + `public/images/lenders/` – lender logo strip on the homepage.
- `data/faqs.ts`, `data/blog.ts`, `data/legal.ts`, `data/pages.ts` – page copy.
- `components/layout/` – Header, SiteNav, Footer, Logo.
- `public/brand/` – logo SVGs (traced from Kirti's own RG monogram artwork; do not redraw).
- `app/styles/tokens.css` – brand colours and spacing variables. Put custom CSS in `app/styles/custom.css` (imported last in `app/layout.tsx`).
- `.env.example` – environment variables. Set them in Vercel → Settings → Environment Variables:
  - `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` – enquiry email
  - `NEXT_PUBLIC_SITE_URL` – optional; production builds default to https://www.rgcapitalsolution.com
  - `NEXT_PUBLIC_ALLOW_INDEXING` – optional; indexing is on for the Vercel production deployment only. `false` blocks search engines

## Current state (Dec 2026)
- Company email, two phone numbers, Vasai West office address and hours are filled in `config/site.ts`.
- Grievance officer box in the footer and its footer link are hidden (commented out) at Kirti's request.
- Contact page has a Google Maps embed (`maps.google.com/maps?q=...&output=embed`). Normal Google Maps share links will not load inside an iframe.
- Banner photos are free Unsplash photos in `public/images/photos/` (credits in data).

## Rules – always follow
- Brand name is **RG Capital Solution**. The old name "Easy Loans" must not appear anywhere (code, text, file or folder names).
- The business is a marketplace/DSA, **never** describe it as a lender, bank or NBFC.
- Never invent interest rates, fees, approval claims, registrations, licences or testimonials. Unknown values stay `null` (rendered as "To be confirmed").
- Using lender logos needs each lender's permission.
- Keep accessibility: alt text, labels, keyboard focus, motion off under `prefers-reduced-motion`.
- Kirti edits files by hand: when suggesting changes, give complete files or exact, clearly located replacements, and make sure `npm.cmd run build` passes.
